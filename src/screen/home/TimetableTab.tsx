import { ScrollView, View, Button } from "$/component/shim"
import { FlatList, SectionList } from "react-native"
import React, { useState } from "react"
import { StyleSheet, Text, TextInput } from "react-native"
import { Calendar } from "react-native-calendars"
import { useAppSelector, useAppDispatch } from "$/tool/hook"
import { actions } from "$/store/slice/Timetable"
import EmojiSelector from 'react-native-emoji-selector'

const cardStyle = StyleSheet.create({
    container: {
        backgroundColor: "lightgray",
        padding: 10,
        borderRadius: 5,
        marginVertical: 5
    },
    editInput: {
        borderWidth: 1,
        borderColor: "gray",
        padding: 5,
        marginVertical: 2,
        fontSize: 16
    },
    button: {
        backgroundColor: "blue",
        padding: 5,
        margin: 2,
        borderRadius: 5
    },
    buttonSelected: {
        backgroundColor: "darkblue"
    },
    text: {
        fontSize: 16,
        fontFamily: 'System'
    },
    title: {
        fontSize: 18,
        fontWeight: 'bold',
        fontFamily: 'System'
    }
})

function Tab(): React.ReactNode {
    const dispatch = useAppDispatch()
    const units = useAppSelector(state => Object.values(state?.timetable?.unitCollection ?? {}).filter(u => u !== undefined))
    const subjects = useAppSelector(state => Object.values(state?.timetable?.subjectCollection ?? {}).filter(s => s !== undefined))
    const entries = useAppSelector(state => Object.values(state?.timetable?.entryCollection ?? {}).filter(e => e !== undefined))
    const weeklyEntries = useAppSelector(state => Object.values(state?.timetable?.weeklySchedule ?? {}).filter(e => e !== undefined))
    const [selectedDate, setSelectedDate] = useState("")
    const [showCalendar, setShowCalendar] = useState(false)
    const [showUnits, setShowUnits] = useState(false)
    const [showSubjects, setShowSubjects] = useState(false)
    const [showAddUnit, setShowAddUnit] = useState(false)
    const [showAddSubject, setShowAddSubject] = useState(false)
    const [showWeekly, setShowWeekly] = useState(false)
    const [editingUnitId, setEditingUnitId] = useState<string | null>(null)
    const [editingSubjectId, setEditingSubjectId] = useState<string | null>(null)
    const [editingWeeklyId, setEditingWeeklyId] = useState<string | null>(null)
    const [editUnitName, setEditUnitName] = useState("")
    const [editUnitEmoji, setEditUnitEmoji] = useState("")
    const [editSubjectName, setEditSubjectName] = useState("")
    const [editSubjectEmoji, setEditSubjectEmoji] = useState("")
    const [editSubjectUnitId, setEditSubjectUnitId] = useState<string | null>(null)
    const [newUnitName, setNewUnitName] = useState("")
    const [newUnitEmoji, setNewUnitEmoji] = useState("")
    const [newSubjectName, setNewSubjectName] = useState("")
    const [newSubjectEmoji, setNewSubjectEmoji] = useState("")
    const [newSubjectUnitId, setNewSubjectUnitId] = useState<string | null>(null)
    const [newWeeklyDay, setNewWeeklyDay] = useState(0)
    const [newWeeklySubjectId, setNewWeeklySubjectId] = useState<string | null>(null)
    const [newWeeklyStartTime, setNewWeeklyStartTime] = useState("")
    const [newWeeklyEndTime, setNewWeeklyEndTime] = useState("")
    const [editWeeklyDay, setEditWeeklyDay] = useState(0)
    const [editWeeklySubjectId, setEditWeeklySubjectId] = useState<string | null>(null)
    const [editWeeklyStartTime, setEditWeeklyStartTime] = useState("")
    const [editWeeklyEndTime, setEditWeeklyEndTime] = useState("")
    const [showAddWeekly, setShowAddWeekly] = useState(false)

    const selectedEntries = entries.filter(e => e.date === selectedDate)
    const selectedWeekly = weeklyEntries.filter(e => e.dayOfWeek === (selectedDate ? new Date(selectedDate).getDay() : -1))
    const getUnit = (id: string) => units.find(u => u.id === id)
    const getSubject = (id: string) => subjects.find(s => s.id === id)
    const formatDuration = (minutes: number): string => {
        const hours = Math.floor(minutes / 60)
        const mins = minutes % 60
        if (hours > 0 && mins > 0) {
            return `${hours} hour${hours > 1 ? 's' : ''}, ${mins} min${mins > 1 ? 's' : ''}`
        } else if (hours > 0) {
            return `${hours} hour${hours > 1 ? 's' : ''}`
        } else {
            return `${mins} min${mins > 1 ? 's' : ''}`
        }
    }

    const addUnit = () => {
        if (newUnitName && newUnitEmoji) {
            dispatch(actions.addUnit({
                name: newUnitName,
                emojiIcon: newUnitEmoji,
                subjects: []
            }))
            setNewUnitName("")
            setNewUnitEmoji("")
            setShowAddUnit(false)
        }
    }

    const addSubject = () => {
        if (newSubjectName && newSubjectEmoji && newSubjectUnitId) {
            dispatch(actions.addSubject({
                name: newSubjectName,
                emojiIcon: newSubjectEmoji,
                unit: { id: newSubjectUnitId }
            }))
            setNewSubjectName("")
            setNewSubjectEmoji("")
            setNewSubjectUnitId(null)
            setShowAddSubject(false)
        }
    }

    const startEditUnit = (unit: any) => {
        setEditingUnitId(unit.id)
        setEditUnitName(unit.name)
        setEditUnitEmoji(unit.emojiIcon)
    }

    const saveEditUnit = () => {
        if (editingUnitId) {
            dispatch(actions.editUnit({
                from: { id: editingUnitId },
                update: {
                    name: editUnitName,
                    emojiIcon: editUnitEmoji,
                    subjects: units.find(u => u.id === editingUnitId)?.subjects || []
                }
            }))
            setEditingUnitId(null)
        }
    }

    const startEditSubject = (subject: any) => {
        setEditingSubjectId(subject.id)
        setEditSubjectName(subject.name)
        setEditSubjectEmoji(subject.emojiIcon)
        setEditSubjectUnitId(subject.unit.id)
    }

    const saveEditSubject = () => {
        if (editingSubjectId && editSubjectUnitId) {
            dispatch(actions.editSubject({
                from: { id: editingSubjectId },
                update: {
                    name: editSubjectName,
                    emojiIcon: editSubjectEmoji,
                    unit: { id: editSubjectUnitId }
                }
            }))
            setEditingSubjectId(null)
        }
    }

    const addWeekly = () => {
        if (newWeeklySubjectId && newWeeklyStartTime && newWeeklyEndTime) {
            dispatch(actions.addWeeklyEntry({
                dayOfWeek: newWeeklyDay,
                subject: { id: newWeeklySubjectId },
                startTime: newWeeklyStartTime,
                endTime: newWeeklyEndTime
            }))
            setNewWeeklySubjectId(null)
            setNewWeeklyStartTime("")
            setNewWeeklyEndTime("")
            setShowAddWeekly(false)
        }
    }

    const startEditWeekly = (entry: any) => {
        setEditingWeeklyId(entry.id)
        setEditWeeklyDay(entry.dayOfWeek)
        setEditWeeklySubjectId(entry.subject.id)
        setEditWeeklyStartTime(entry.startTime)
        setEditWeeklyEndTime(entry.endTime)
    }

    const saveEditWeekly = () => {
        if (editingWeeklyId && editWeeklySubjectId) {
            dispatch(actions.editWeeklyEntry({
                from: { id: editingWeeklyId },
                update: {
                    dayOfWeek: editWeeklyDay,
                    subject: { id: editWeeklySubjectId },
                    startTime: editWeeklyStartTime,
                    endTime: editWeeklyEndTime
                }
            }))
            setEditingWeeklyId(null)
        }
    }

    const markedDates = entries.reduce((acc, entry) => {
        if (entry && entry.date) {
            acc[entry.date] = { marked: true, dotColor: 'blue' }
        }
        return acc
    }, {} as Record<string, any>)

    return <ScrollView>
        <Button onPress={() => setShowCalendar(!showCalendar)}>
            <Text>{showCalendar ? 'Hide' : 'Show'} Calendar</Text>
        </Button>
        {showCalendar && (
            <Calendar
                onDayPress={(day) => setSelectedDate(day.dateString)}
                markedDates={{
                    ...markedDates,
                    [selectedDate]: { selected: true, marked: markedDates[selectedDate]?.marked, selectedColor: 'green' }
                }}
            />
        )}

        <Button onPress={() => setShowUnits(!showUnits)}>
            <Text>{showUnits ? 'Hide' : 'Show'} Units</Text>
        </Button>
        {showUnits && (
            <>
                <FlatList
                    data={units}
                    keyExtractor={(item) => item.id}
                    renderItem={({ item }) => (
                        <View style={cardStyle.container}>
                            {editingUnitId === item.id ? (
                                <>
                                    <TextInput style={cardStyle.editInput} value={editUnitName} onChangeText={setEditUnitName} placeholder="Unit Name" />
                                    <Text>Select Emoji:</Text>
                                    <EmojiSelector onEmojiSelected={(emoji) => setEditUnitEmoji(emoji)} />
                                    <View style={{ flexDirection: 'row' }}>
                                        <Button onPress={saveEditUnit}><Text>Save</Text></Button>
                                        <Button onPress={() => setEditingUnitId(null)}><Text>Cancel</Text></Button>
                                    </View>
                                </>
                            ) : (
                                <>
                                    <Text>{item.emojiIcon} {item.name}</Text>
                                    <Text>Subjects: {item.subjects.length}</Text>
                                    <View style={{ flexDirection: 'row' }}>
                                        <Button onPress={() => startEditUnit(item)}><Text>Edit</Text></Button>
                                        <Button onPress={() => dispatch(actions.removeUnit({ id: item.id }))}><Text>Delete</Text></Button>
                                    </View>
                                </>
                            )}
                        </View>
                    )}
                />
                {!showAddUnit ? (
                    <Button onPress={() => setShowAddUnit(true)}>
                        <Text>Add Unit</Text>
                    </Button>
                ) : (
                    <View style={cardStyle.container}>
                        <TextInput style={cardStyle.editInput} value={newUnitName} onChangeText={setNewUnitName} placeholder="Unit Name" />
                        <Text>Select Emoji:</Text>
                        <EmojiSelector onEmojiSelected={(emoji) => setNewUnitEmoji(emoji)} />
                        <View style={{ flexDirection: 'row' }}>
                            <Button onPress={addUnit}><Text>Add</Text></Button>
                            <Button onPress={() => setShowAddUnit(false)}><Text>Cancel</Text></Button>
                        </View>
                    </View>
                )}
            </>
        )}

        <Button onPress={() => setShowSubjects(!showSubjects)}>
            <Text>{showSubjects ? 'Hide' : 'Show'} Subjects</Text>
        </Button>
        {showSubjects && (
            <>
                <FlatList
                    data={subjects}
                    keyExtractor={(item) => item.id}
                    renderItem={({ item }) => {
                        const unit = getUnit(item.unit.id)
                        return (
                            <View key={item.id} style={cardStyle.container}>
                                {editingSubjectId === item.id ? (
                                    <>
                                        <TextInput style={cardStyle.editInput} value={editSubjectName} onChangeText={setEditSubjectName} placeholder="Subject Name" />
                                        <Text>Select Emoji:</Text>
                                        <EmojiSelector onEmojiSelected={(emoji) => setEditSubjectEmoji(emoji)} />
                                        <Text>Select Unit:</Text>
                                        <View style={{ flexDirection: 'row', flexWrap: 'wrap' }}>
                                            {units.map(unit => (
                                                <Button key={unit.id} onPress={() => setEditSubjectUnitId(unit.id)} style={editSubjectUnitId === unit.id ? cardStyle.buttonSelected : cardStyle.button}>
                                                    <Text style={{ color: 'white' }}>{unit.emojiIcon} {unit.name}</Text>
                                                </Button>
                                            ))}
                                        </View>
                                        <View style={{ flexDirection: 'row' }}>
                                            <Button onPress={saveEditSubject}><Text>Save</Text></Button>
                                            <Button onPress={() => setEditingSubjectId(null)}><Text>Cancel</Text></Button>
                                        </View>
                                    </>
                                ) : (
                                    <>
                                        <Text>{item.emojiIcon} {item.name}</Text>
                                        <Text>Unit: {unit ? unit.name : 'Unknown'}</Text>
                                        <View style={{ flexDirection: 'row' }}>
                                            <Button onPress={() => startEditSubject(item)}><Text>Edit</Text></Button>
                                            <Button onPress={() => dispatch(actions.removeSubject({ id: item.id }))}><Text>Delete</Text></Button>
                                        </View>
                                    </>
                                )}
                            </View>
                        )
                    }}
                />
                {!showAddSubject ? (
                    <Button onPress={() => setShowAddSubject(true)}>
                        <Text>Add Subject</Text>
                    </Button>
                ) : (
                    <View style={cardStyle.container}>
                        <TextInput style={cardStyle.editInput} value={newSubjectName} onChangeText={setNewSubjectName} placeholder="Subject Name" />
                        <Text>Select Emoji:</Text>
                        <EmojiSelector onEmojiSelected={(emoji) => setNewSubjectEmoji(emoji)} />
                        <Text>Select Unit:</Text>
                        <View style={{ flexDirection: 'row', flexWrap: 'wrap' }}>
                            {units.map(unit => (
                                <Button key={unit.id} onPress={() => setNewSubjectUnitId(unit.id)} style={newSubjectUnitId === unit.id ? cardStyle.buttonSelected : cardStyle.button}>
                                    <Text style={{ color: 'white' }}>{unit.emojiIcon} {unit.name}</Text>
                                </Button>
                            ))}
                        </View>
                        <View style={{ flexDirection: 'row' }}>
                            <Button onPress={addSubject}><Text>Add</Text></Button>
                            <Button onPress={() => setShowAddSubject(false)}><Text>Cancel</Text></Button>
                        </View>
                    </View>
                )}
            </>
        )}

        <Button onPress={() => setShowWeekly(!showWeekly)}>
            <Text>{showWeekly ? 'Hide' : 'Show'} Weekly Schedule</Text>
        </Button>
        {showWeekly && (
            <>
                <SectionList
                    sections={[
                        { title: 'Sunday', data: weeklyEntries.filter(e => e.dayOfWeek === 0) },
                        { title: 'Monday', data: weeklyEntries.filter(e => e.dayOfWeek === 1) },
                        { title: 'Tuesday', data: weeklyEntries.filter(e => e.dayOfWeek === 2) },
                        { title: 'Wednesday', data: weeklyEntries.filter(e => e.dayOfWeek === 3) },
                        { title: 'Thursday', data: weeklyEntries.filter(e => e.dayOfWeek === 4) },
                        { title: 'Friday', data: weeklyEntries.filter(e => e.dayOfWeek === 5) },
                        { title: 'Saturday', data: weeklyEntries.filter(e => e.dayOfWeek === 6) },
                    ]}
                    keyExtractor={(item) => item.id}
                    renderSectionHeader={({ section }) => <Text style={cardStyle.title}>{section.title}</Text>}
                    renderItem={({ item }) => {
                        const subject = getSubject(item.subject.id)
                        return (
                            <View style={cardStyle.container}>
                                {editingWeeklyId === item.id ? (
                                    <>
                                        <Text>Select Day:</Text>
                                        <View style={{ flexDirection: 'row', flexWrap: 'wrap' }}>
                                            {['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'].map((day, index) => (
                                                <Button key={index} onPress={() => setEditWeeklyDay(index)} style={editWeeklyDay === index ? cardStyle.buttonSelected : cardStyle.button}>
                                                    <Text style={{ color: 'white' }}>{day}</Text>
                                                </Button>
                                            ))}
                                        </View>
                                        <Text>Select Subject:</Text>
                                        <View style={{ flexDirection: 'row', flexWrap: 'wrap' }}>
                                            {subjects.map(sub => (
                                                <Button key={sub.id} onPress={() => setEditWeeklySubjectId(sub.id)} style={editWeeklySubjectId === sub.id ? cardStyle.buttonSelected : cardStyle.button}>
                                                    <Text style={{ color: 'white' }}>{sub.emojiIcon} {sub.name}</Text>
                                                </Button>
                                            ))}
                                        </View>
                                        <TextInput style={cardStyle.editInput} value={editWeeklyStartTime} onChangeText={setEditWeeklyStartTime} placeholder="Start Time (HH:MM)" />
                                        <TextInput style={cardStyle.editInput} value={editWeeklyEndTime} onChangeText={setEditWeeklyEndTime} placeholder="End Time (HH:MM)" />
                                        <View style={{ flexDirection: 'row' }}>
                                            <Button onPress={saveEditWeekly}><Text>Save</Text></Button>
                                            <Button onPress={() => setEditingWeeklyId(null)}><Text>Cancel</Text></Button>
                                        </View>
                                    </>
                                ) : (
                                    <>
                                        <Text>{subject ? `${subject.emojiIcon} ${subject.name}` : 'Unknown Subject'}</Text>
                                        <Text>{item.startTime} - {item.endTime}</Text>
                                        <View style={{ flexDirection: 'row' }}>
                                            <Button onPress={() => startEditWeekly(item)}><Text>Edit</Text></Button>
                                            <Button onPress={() => dispatch(actions.removeWeeklyEntry({ id: item.id }))}><Text>Delete</Text></Button>
                                        </View>
                                    </>
                                )}
                            </View>
                        )
                    }}
                />
                {!showAddWeekly ? (
                    <Button onPress={() => setShowAddWeekly(true)}>
                        <Text>Add Weekly Entry</Text>
                    </Button>
                ) : (
                    <View style={cardStyle.container}>
                        <Text>Select Day:</Text>
                        <View style={{ flexDirection: 'row', flexWrap: 'wrap' }}>
                            {['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'].map((day, index) => (
                                <Button key={index} onPress={() => setNewWeeklyDay(index)} style={newWeeklyDay === index ? cardStyle.buttonSelected : cardStyle.button}>
                                    <Text style={{ color: 'white' }}>{day}</Text>
                                </Button>
                            ))}
                        </View>
                        <Text>Select Subject:</Text>
                        <View style={{ flexDirection: 'row', flexWrap: 'wrap' }}>
                            {subjects.map(sub => (
                                <Button key={sub.id} onPress={() => setNewWeeklySubjectId(sub.id)} style={newWeeklySubjectId === sub.id ? cardStyle.buttonSelected : cardStyle.button}>
                                    <Text style={{ color: 'white' }}>{sub.emojiIcon} {sub.name}</Text>
                                </Button>
                            ))}
                        </View>
                        <TextInput style={cardStyle.editInput} value={newWeeklyStartTime} onChangeText={setNewWeeklyStartTime} placeholder="Start Time (HH:MM)" />
                        <TextInput style={cardStyle.editInput} value={newWeeklyEndTime} onChangeText={setNewWeeklyEndTime} placeholder="End Time (HH:MM)" />
                        <View style={{ flexDirection: 'row' }}>
                            <Button onPress={addWeekly}><Text>Add</Text></Button>
                            <Button onPress={() => setShowAddWeekly(false)}><Text>Cancel</Text></Button>
                        </View>
                    </View>
                )}
            </>
        )}

        {selectedDate && (
            <View>
                <Text style={cardStyle.title}>Weekly Schedule for {selectedDate} ({['Sunday','Monday','Tuesday','Wednesday','Thursday','Friday','Saturday'][new Date(selectedDate).getDay()]}):</Text>
                {selectedWeekly.map(entry => {
                    const subject = getSubject(entry.subject.id)
                    return (
                        <View key={entry.id} style={cardStyle.container}>
                            <Text>{subject ? `${subject.emojiIcon} ${subject.name}` : 'Unknown Subject'}</Text>
                            <Text>{entry.startTime} - {entry.endTime}</Text>
                        </View>
                    )
                })}
            </View>
        )}
    </ScrollView>
}

export default Tab