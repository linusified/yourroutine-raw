import { ScrollView, View, FlatList } from "react-native"
import { Button } from "$/component/shim"
import { RootState } from "$/store/slice"
import React, { useState } from "react"
import { StyleSheet, Text, TextInput } from "react-native"
import { useAppSelector, useAppDispatch } from "$/tool/hook"
import { displayMoney } from "$/tool/money"
import { actions, Transaction, TransactionType } from "$/store/slice/Expense"
import "@formatjs/intl"
const cardStyle = StyleSheet.create({
    balanceContainer: {
        backgroundColor: "darkblue",
        padding: 10,
        margin: 10,
        borderRadius: 10,
    },
    title: {
        color: "white"
    },
    balance: {
        color: "white"
    },
    transactionContainer: {
        backgroundColor: "lightgray",
        padding: 10,
        borderRadius: 10,
        margin:10,
    },
    categoryButton: {
        backgroundColor: "blue",
        padding: 10,
        margin: 2,
        borderRadius: 10
    },
    categoryButtonSelected: {
        backgroundColor: "darkblue",
        borderRadius: 10,
        padding:10,
        margin:2
    },
    editInput: {
        borderWidth: 1,
        borderColor: "gray",
        padding: 5,
        marginVertical: 2
    }
})
function YourBalance(): React.ReactNode {
    const balance = useAppSelector(state => state.expense.balance)
    const defaultCurrency = useAppSelector(state => state.expense.defaultCurrency)
    // 
    return <View style={cardStyle.balanceContainer}>
        <Text style={cardStyle.title}>Your balance</Text>
        <Text style={cardStyle.balance}>{balance}</Text>
    </View>
}
function Tab(): React.ReactNode {
    const dispatch = useAppDispatch()
    const transactions = useAppSelector(state => Object.values(state.expense.transactionCollection).filter(t => t !== undefined))
    const categories = useAppSelector(state => Object.values(state.expense.categoryCollection).filter(c => c !== undefined))
    const historyLimit = useAppSelector(state => state.expense.historyLimit)
    const defaultCurrency = useAppSelector(state => state.expense.defaultCurrency)
    const [filterCategory, setFilterCategory] = useState<string | null>(null)
    const [editingId, setEditingId] = useState<string | null>(null)
    const [editDescription, setEditDescription] = useState("")
    const [editAmount, setEditAmount] = useState("")
    const [editCategoryId, setEditCategoryId] = useState<string | null>(null)

    const [newTransaction, setNewTransaction] = useState<{
        description: string,
        categoryId: string | null,
        type: TransactionType | null,
        amount: string
    }>({
        description: '',
        categoryId: null,
        type: null,
        amount: ''
    })
    const [newType, setNewType] = useState(TransactionType.Out)
    const [showAddForm, setShowAddForm] = useState(false)

    const filteredTransactions = historyLimit ? transactions.sort((a, b) => b.id.localeCompare(a.id)).slice(0, historyLimit).filter(t => filterCategory ? t.category?.id === filterCategory : true) : transactions.filter(t => filterCategory ? t.category?.id === filterCategory : true)

    const getCategory = (id: string | undefined) => categories.find(c => c.id === id)

    const resetEdit = () => {
        for (const k of Object.keys(newTransaction)) {
            setNewTransaction({...newTransaction, [k]:null})
        }
    }

    const saveEdit = () => {
        if (editingId) {
            dispatch(actions.editTransaction({
                from: { id: editingId },
                update: {
                    description: editDescription,
                    balance: parseFloat(editAmount) || 0,
                    category: editCategoryId ? { id: editCategoryId } : null,
                    type: transactions.find(t => t.id === editingId)?.type || TransactionType.Out,
                    currency: transactions.find(t => t.id === editingId)?.currency || defaultCurrency
                }
            }))
            setEditingId(null)
        }
    }

    const addTransaction = () => {
        const amountNum = parseFloat(newTransaction.amount);
        if (newTransaction.description && !isNaN(amountNum)) {
            dispatch(actions.addTransaction({
                description: newTransaction.description,
                balance: amountNum,
                category: newTransaction.categoryId ? { id: newTransaction.categoryId } : null,
                type: newType,
                currency: defaultCurrency
            }))
            setNewTransaction({
                description: '',
                categoryId: null,
                type: null,
                amount: ''
            });
        }
    }

    function startEdit(transaction: Transaction): void {
        setEditingId(transaction.id)
        setEditDescription(transaction.description || "")
        setEditAmount(transaction.balance !== undefined ? String(transaction.balance) : "")
        setEditCategoryId(transaction.category ? transaction.category.id : null)
    }

    return <ScrollView>
        <YourBalance />
        {!showAddForm ? (
            <View style={{backgroundColor:"orange", margin:10, borderRadius:10, display:"flex", justifyContent:"center", alignItems:"center"}}>
                <Button onPress={() => setShowAddForm(true)}>
                    <Text>Add Transaction</Text>
                </Button>
            </View>
        ) : (
            <View style={cardStyle.transactionContainer}>
                <Text>Add New Transaction:</Text>
                <TextInput
                    style={cardStyle.editInput}
                    value={newTransaction.description}
                    onChangeText={(text) => setNewTransaction({ ...newTransaction, description: text })}
                    placeholder="Description"
                />
                <TextInput
                    style={cardStyle.editInput}
                    value={newTransaction.amount}
                    onChangeText={(text) => setNewTransaction({ ...newTransaction, amount: text.replace(/[^0-9.]/g, '') })}
                    placeholder="Amount"
                    keyboardType="numeric"
                />
                <Text>Type:</Text>
                <View style={{ flexDirection: 'row' }}>
                    <Button onPress={() => setNewTransaction({...newTransaction, type:TransactionType.In})} style={newType === TransactionType.In ? cardStyle.categoryButtonSelected : cardStyle.categoryButton}>
                        <Text style={{ color: 'white' }}>Income</Text>
                    </Button>
                    <Button onPress={() => setNewTransaction({...newTransaction, type:TransactionType.Out})} style={newType === TransactionType.Out ? cardStyle.categoryButtonSelected : cardStyle.categoryButton}>
                        <Text style={{ color: 'white' }}>Expense</Text>
                    </Button>
                </View>
                <Text>Select Category:</Text>
                <View style={{ flexDirection: 'row', flexWrap: 'wrap' }}>
                    <Button onPress={() => setNewTransaction({ ...newTransaction, categoryId: null })} style={newTransaction.categoryId === null ? cardStyle.categoryButtonSelected : cardStyle.categoryButton}>
                        <Text style={{ color: 'white' }}>None</Text>
                    </Button>
                    {categories.map(cat => (
                        <Button key={cat.id} onPress={() => setNewTransaction({ ...newTransaction, categoryId: cat.id })} style={newTransaction.categoryId === cat.id ? cardStyle.categoryButtonSelected : cardStyle.categoryButton}>
                            <Text style={{ color: 'white' }}>{cat.emojiIcon} {cat.name}</Text>
                        </Button>
                    ))}
                </View>
                <View style={{ flexDirection: 'row' }}>
                    <Button onPress={addTransaction}>
                        <Text>Add</Text>
                    </Button>
                    <Button onPress={() => setShowAddForm(false)}>
                        <Text>Cancel</Text>
                    </Button>
                </View>
            </View>
        )}
        <View style={{ margin: 10, backgroundColor: "lightblue", padding: 10, borderRadius: 10 }}>
            <Text>Filter by Category:</Text>
            <View style={{ flexDirection: 'row', flexWrap: 'wrap' }}>
                <Button onPress={() => setFilterCategory(null)} style={filterCategory === null ? cardStyle.categoryButtonSelected : cardStyle.categoryButton}>
                    <Text style={{ color: 'white' }}>All</Text>
                </Button>
                {categories.map(cat => (
                    <Button key={cat.id} onPress={() => setFilterCategory(cat.id)} style={filterCategory === cat.id ? cardStyle.categoryButtonSelected : cardStyle.categoryButton}>
                        <Text style={{ color: 'white' }}>{cat.emojiIcon} {cat.name}</Text>
                    </Button>
                ))}
            </View>
        </View>
        <View style={{ margin: 10, padding: 10, backgroundColor: "lightblue", borderRadius: 10 }}>
            <Text>Transactions:</Text>
            <FlatList
                data={filteredTransactions}
                keyExtractor={(item) => item.id}
                renderItem={({ item: transaction }) => (
                    <View style={cardStyle.transactionContainer}>
                        {editingId === transaction.id ? (
                            <>
                                <TextInput
                                    style={cardStyle.editInput}
                                    value={editDescription}
                                    onChangeText={setEditDescription}
                                    placeholder="Description"
                                />
                                <TextInput
                                    style={cardStyle.editInput}
                                    value={editAmount}
                                    onChangeText={setEditAmount}
                                    placeholder="Amount"
                                    keyboardType="numeric"
                                />
                                <Text>Select Category:</Text>
                                <View style={{ flexDirection: 'row', flexWrap: 'wrap' }}>
                                    <Button onPress={() => setEditCategoryId(null)} style={editCategoryId === null ? cardStyle.categoryButtonSelected : cardStyle.categoryButton}>
                                        <Text style={{ color: 'white' }}>None</Text>
                                    </Button>
                                    {categories.map(cat => (
                                        <Button key={cat.id} onPress={() => setEditCategoryId(cat.id)} style={editCategoryId === cat.id ? cardStyle.categoryButtonSelected : cardStyle.categoryButton}>
                                            <Text style={{ color: 'white' }}>{cat.emojiIcon} {cat.name}</Text>
                                        </Button>
                                    ))}
                                </View>
                                <Button onPress={saveEdit}>
                                    <Text>Save</Text>
                                </Button>
                                <Button onPress={() => setEditingId(null)}>
                                    <Text>Cancel</Text>
                                </Button>
                            </>
                        ) : (
                            <View>
                                <Text>{transaction.category ? `${getCategory(transaction.category.id)?.emojiIcon} ${getCategory(transaction.category.id)?.name}` : 'No Category'}</Text>
                                <View >
                                    <Text>{transaction.description}</Text>
                                    <Text>{transaction.balance}</Text>
                                </View>
                                <Button style={{ backgroundColor: "purple", borderRadius: 10, display: "flex", justifyContent: "center", alignItems: "center" }} onPress={() => startEdit(transaction)}>
                                    <Text style={{ color: "white" }}>Edit</Text>
                                </Button>
                            </View>
                        )}
                    </View>
                )}
            />
        </View>
    </ScrollView>
}
export default Tab