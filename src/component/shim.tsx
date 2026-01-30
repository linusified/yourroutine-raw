import React from "react";
import { ViewProps, View as RNView, ScrollView as RNSV, TouchableOpacity, TouchableOpacityProps } from "react-native";
const standardSpacing = 10
export function View({style, ...rest}:ViewProps) {
    return <RNView style={[{margin:standardSpacing},style]} {...rest}/>
}
export function ScrollView({style, ...rest}:ViewProps) {
    return <RNSV style={[{margin:standardSpacing},style]} {...rest}/>
}
export function Button({style, ...rest}:TouchableOpacityProps & {children:React.ReactNode}) {
    return <TouchableOpacity style={[{padding:standardSpacing/2, margin:standardSpacing/2},style]} {...rest}/>
}