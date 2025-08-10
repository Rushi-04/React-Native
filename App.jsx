import { StyleSheet, Text, View, Image, Button, TextInput ,Pressable, Touchable, TouchableHighlight, Alert, TouchableOpacity, SafeAreaView, useColorScheme, ScrollView, FlatList } from 'react-native'
import {React, useState} from 'react'


const App = () => {

  const dummyData = [
    { id: 1, name: 'Rushi', class: '3S', image: 'https://plus.unsplash.com/premium_photo-1678197937465-bdbc4ed95815?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8NXx8cGVyc29ufGVufDB8fDB8fHww' },
    { id: 2, name: 'Yash', class: '3N', image: 'https://images.unsplash.com/photo-1504593811423-6dd665756598?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MTh8fHBlcnNvbnxlbnwwfHwwfHx8MA%3D%3D' },
    { id: 3, name: 'Pavan', class: '3U', image: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?q=80&w=764&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D' },
    { id: 4, name: 'Shantanu', class: '1S', image: 'https://plus.unsplash.com/premium_photo-1678197937465-bdbc4ed95815?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8NXx8cGVyc29ufGVufDB8fDB8fHww' },
    { id: 5, name: 'Atharv', class: '2N', image: 'https://images.unsplash.com/photo-1504593811423-6dd665756598?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MTh8fHBlcnNvbnxlbnwwfHwwfHx8MA%3D%3D' },
    { id: 6, name: 'Om', class: '4U', image: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?q=80&w=764&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D' },
    { id: 7, name: 'Suraj', class: '2S', image: 'https://plus.unsplash.com/premium_photo-1678197937465-bdbc4ed95815?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8NXx8cGVyc29ufGVufDB8fDB8fHww' },
    { id: 8, name: 'Harsh', class: '4Y', image: 'https://images.unsplash.com/photo-1504593811423-6dd665756598?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MTh8fHBlcnNvbnxlbnwwfHwwfHx8MA%3D%3D' },
    { id: 9, name: 'Purav', class: '2U', image: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?q=80&w=764&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D' },
    { id: 10, name: 'Rushi', class: '2S', image: 'https://plus.unsplash.com/premium_photo-1678197937465-bdbc4ed95815?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8NXx8cGVyc29ufGVufDB8fDB8fHww' },
    { id: 11, name: 'Kom', class: '1N', image: 'https://images.unsplash.com/photo-1504593811423-6dd665756598?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MTh8fHBlcnNvbnxlbnwwfHwwfHx8MA%3D%3D' },
    { id: 12, name: 'Lalit', class: '3U', image: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?q=80&w=764&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D' },
    { id: 13, name: 'Madari', class: '4S', image: 'https://plus.unsplash.com/premium_photo-1678197937465-bdbc4ed95815?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8NXx8cGVyc29ufGVufDB8fDB8fHww' },
    { id: 14, name: 'Panvala', class: '1N', image: 'https://images.unsplash.com/photo-1504593811423-6dd665756598?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MTh8fHBlcnNvbnxlbnwwfHwwfHx8MA%3D%3D' },
    { id: 15, name: 'Supabase', class: '1U', image: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?q=80&w=764&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D' },
    { id: 16, name: 'Tiny', class: '2S', image: 'https://plus.unsplash.com/premium_photo-1678197937465-bdbc4ed95815?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8NXx8cGVyc29ufGVufDB8fDB8fHww' },
    { id: 17, name: 'Monk', class: '4N', image: 'https://images.unsplash.com/photo-1504593811423-6dd665756598?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MTh8fHBlcnNvbnxlbnwwfHwwfHx8MA%3D%3D' },
    { id: 18, name: 'Pille', class: '3U', image: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?q=80&w=764&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D' },
    { id: 19, name: 'Panvala', class: '1N', image: 'https://images.unsplash.com/photo-1504593811423-6dd665756598?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MTh8fHBlcnNvbnxlbnwwfHwwfHx8MA%3D%3D' },
    { id: 20, name: 'Supabase', class: '1U', image: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?q=80&w=764&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D' },
    { id: 21, name: 'Tiny', class: '2S', image: 'https://plus.unsplash.com/premium_photo-1678197937465-bdbc4ed95815?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8NXx8cGVyc29ufGVufDB8fDB8fHww' },
    { id: 22, name: 'Monk', class: '4N', image: 'https://images.unsplash.com/photo-1504593811423-6dd665756598?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MTh8fHBlcnNvbnxlbnwwfHwwfHx8MA%3D%3D' },
    { id: 23, name: 'Pille', class: '3U', image: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?q=80&w=764&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D' },
  ]

  const [text, setText] = useState('');
  const [submitedtext, setSubmitedText] = useState('');

  const handleSubmit = () => {
    setSubmitedText(text);
    setText('');
  }

  const myTheme = useColorScheme();
  const isDarkMode = myTheme === 'dark';

  const bgColor = isDarkMode ? '#3d3d3dff' : 'white';
  const textColor = isDarkMode ? 'white' : 'black';

  return (
    <SafeAreaView style={[styles.cont, { marginTop: 50 }]}>
      {/* Text */}
      {/* <Text>App</Text> */}

      {/* Using Button */}
      {/* <Button title='Hello'></Button> */}

      {/* Using Touchables */}
      {/* <TouchableHighlight 
      style={{backgroundColor: 'black', height: 30,width: 100 ,justifyContent: 'center',alignItems: 'center', borderRadius: 8}}
      onPress={() => {Alert.alert("You Pressed Touchable Highlight button!")}}
      >
        <Text style={{color: 'white'}}>Highlight</Text>
      </TouchableHighlight>

      <TouchableOpacity
      style={{backgroundColor: 'black', height: 30,width: 100 ,justifyContent: 'center',alignItems: 'center', borderRadius: 8}}
      onPress={() => {Alert.alert("You Pressed Touchable Highlight button!")}}
      >
        <Text style={{color: 'white'}}>Opacity</Text>
      </TouchableOpacity> */}

      {/* Image */}
      {/* <Image 
       source={{ uri: "https://images.unsplash.com/photo-1612036782180-6f0b6cd846fe?q=80&w=1170&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D"}}
       style={{width: '100%', height: 150}}
      /> */}

      {/* Using Pressables */}
      {/* <Pressable 
      style={[styles.container]}
      onPress={() => {Alert.alert("Hello")}}
      >
        <Text style={styles.text}>Marvelous</Text>
      </Pressable> */}

      {/* <ScrollView
      contentContainerStyle={{gap: 10, padding: 20}}
      horizontal>
      <View style={styles.box1}/>
      <View style={styles.box2}>
        
      </View>
      <View style={styles.box3}/>
      <View style={styles.box1}/>
      <View style={styles.box2}/>
      <View style={styles.box3}/>
      <View style={styles.box1}/>
      <View style={styles.box2}/>
      <View style={styles.box3}/>
      <View style={styles.box1}/>
      <View style={styles.box2}/>
      <View style={styles.box3}/>
      <View style={styles.box1}/>
      <View style={styles.box2}/>
      <View style={styles.box3}/>
      <View style={styles.box1}/>
      <View style={styles.box2}/>
      <View style={styles.box3}/>
      <View style={styles.box1}/>
      <View style={styles.box2}/>
      </ScrollView>
     */}
      {/* <FlatList
        data={dummyData}
        renderItem={({ item }) => (
          <View style={styles.card}>
            <Image
              style={{ width: 40, height: 40, borderRadius: 50 }}
              source={{ uri: item.image }} />
            <Text>{item.name}</Text>
            <Text>{item.class}</Text>
          </View>
        )}
        keyExtractor={item => item.id}
        ItemSeparatorComponent={<View style={{height:10}}/>}
        numColumns={2}
        columnWrapperStyle={{gap: 10}}
        // extraData={}
        // horizontal
      /> */}
      

      <View style={[styles.cont, {flex:1, justifyContent: 'center', alignItems: 'center'}]}>
        <Text style={styles.title}>Hello</Text>
        <TextInput
        placeholder='Please Enter Here...'
        style={styles.input}
        value={text}
        onChangeText={setText}
        multiline
        numberOfLines={1}
        />
        <Button title='Submit' onPress={handleSubmit}></Button>

        {submitedtext ? (<Text style={{fontSize:22, fontWeight: 'bold', margin: 10}}>Result : {submitedtext} </Text>): null}
      </View>

    </SafeAreaView>
  )
}

export default App

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: 'black',
    flexDirection: 'column',
    justifyContent: 'space-evenly',
    alignItems: 'center',
    flexWrap: 'wrap',
    alignContent: 'center'

  },
  cont: {
    width: '100%',
    height: '100%',
    // backgroundColor: '#dadada',
    paddingVertical: 10,
    paddingHorizontal: 20
  },

  text: {
    
    fontSize: 25,
    fontWeight: 'bold'
  },
  box1: {
    height: 90,
    width: 90,
    backgroundColor: '#ff600aff',
    borderRadius: 50
    // alignSelf: 'flex-start' 
  },
  box2: {
    height: 90,
    width: 90,
    backgroundColor: 'white',
    borderRadius: 50

  },
  box3: {
    height: 90,
    width: 90,
    backgroundColor: 'green',
    // alignSelf: 'flex-end'
    borderRadius: 50
  },
  card: {
    width: 100,
    height: 100,
    backgroundColor: 'white',
    padding: 20,
    borderRadius: 10,
    alignItems: 'center',
    justifyContent: 'center'
  },
  title : {
    fontSize: 28,
    fontWeight: '500'
  },
  input : {
    width: '100%',
    borderWidth: 1,
    borderRadius: 5,
    padding: 10,
    paddingVertical: 15,
    margin: 15
  }
})