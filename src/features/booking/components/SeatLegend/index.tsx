import React from 'react';
import {View,Text} from 'react-native';

const Item=({color,title}:any)=>(
<View
style={{
flexDirection:'row',
alignItems:'center',
marginBottom:12,
width:'48%',
}}
>

<View
style={{
width:14,
height:14,
borderRadius:4,
backgroundColor:color,
marginRight:8,
}}
/>

<Text>{title}</Text>

</View>
);

export default function SeatLegend(){

return(

<View
style={{
flexDirection:'row',
flexWrap:'wrap',
paddingHorizontal:24,
marginTop:12,
}}
>

<Item
title="Selected"
color="#CD9D0F"
/>

<Item
title="Not available"
color="#A6A6A6"
/>

<Item
title="VIP (150$)"
color="#564CA3"
/>

<Item
title="Regular (50$)"
color="#61C3F2"
/>

</View>

);

}