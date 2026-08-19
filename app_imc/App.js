import { View, Text, StyleSheet, Button, TextInput } from 'react-native';

import {useState} from "react";

export default function App() {
  const [weight, setWeight] = useState("");
  const [height, setHeight] = useState("");
  const [name, setName] = useState("");
  var imc = weight / (height * height);

  const IMCcalculate = () => {
  const imc = Number(weight) / (Number(height) * Number(height));
    let classification;

    if (!name || !weight || !height) {
      alert("Digite valores válidos!");
      return;
    }

    else{
      if (imc < 18.5) {
        classification = "Abaixo do peso";
      } else if (imc < 25) {
        classification = "Peso normal";
      } else if (imc < 30) {
        classification = "Sobrepeso";
      } else {
        classification = "Obesidade";
      }
      alert(name + ", seu IMC atual é: " + imc.toFixed(2) + "\n" + "Sua classificação é: " + classification);
    }
  };
  const clearInputs = () => {
    setName("");
    setWeight("");
    setHeight("");
  };

  return (
    <View style={style.app}>
      <Text style={style.name}>
        Pedro Benetti
      </Text>
      <Text style={style.title}>
        IMC Calculator
      </Text>
      <Text style={style.desc}>
        Put your infos to calculate your IMC
      </Text>

      <TextInput style={style.campo} placeholder={"Name..."} keyboardType="deafult" placeholderTextColor="#B0B0B0" value={name} onChangeText={setName}/>

      <TextInput style={style.campo} placeholder={"Weight..."} keyboardType="numeric" placeholderTextColor="#B0B0B0" value={weight} onChangeText={setWeight}/>

      <TextInput style={style.campo} placeholder={"height..."} keyboardType="numeric" placeholderTextColor="#B0B0B0" value={height} onChangeText={setHeight}/>

      <Button title="Clean" color="red" onPress={clearInputs}>
      </Button>

      <Text> </Text>
      
      <Button title="calculate" color="green" onPress={IMCcalculate}>
      </Button>

      <Text style={style.result}>
        {imc.toFixed(2)}
      </Text>
    </View>
  );
}

const style = StyleSheet.create({
  name:{
    fontSize: 20,
    color: '#FFFFFF',
    fontWeight: "bold"
  },
  desc:{
    fontSize: 15,
    color: '#00000',
    marginBottom: 20
  },
  title: {
    fontSize: 40,
    color: '#80EF80',
    fontWeight: "bold",
  },
  result: {
    fontSize: 75,
    color: 'blue',
    fontWeight: "bold"

  },
  app:{
    flex:1,
    backgroundColor: "#A47DAB",
    justifyContent:"center",
    alignItems: "center",
  },
  campo:{
    width: 200,
    height: 30,
    backgroundColor: "#FFFFFF",
    borderWidth: 2,
    borderRadius: 30,
    marginBottom: 10,
    paddingHorizontal: 15,
    fontStyle: "italic",
  },
});
