import { useState } from "react";
import {
    View,
    Text,
    TextInput,
    TouchableOpacity,
    FlatList,
    Alert,
} from "react-native";

import Cabecalho from "./components/cabecalho";
import ItemTarefa from "./components/itemTarefa";
import estilos from "./estilos/estilos";

export default function TelaPrincipal() {
    const [tarefa, setTarefa] = useState("");

    const [tarefas, setTarefas] = useState([
        {
            id: "1",
            descricao: "Estudar",
            concluida: false,
        },
        {
            id: "2",
            descricao: "Arrumar",
            concluida: true,
        },
    ]);

    function adicionarTarefa() {
        if (tarefa.trim() === "") {
            Alert.alert(
                "Atenção",
                "Digite uma tarefa antes de adicionar."
            );
            return;
        }

        const novaTarefa = {
            id: Date.now().toString(),
            descricao: tarefa.trim(),
            concluida: false,
        };

        setTarefas((tarefasAtuais) => [
            ...tarefasAtuais,
            novaTarefa,
        ]);

        setTarefa("");
    }

    function concluirTarefa(id) {
        setTarefas((tarefasAtuais) =>
            tarefasAtuais.map((item) => {
                if (item.id === id) {
                    return {
                        ...item,
                        concluida: !item.concluida,
                    };
                }

                return item;
            })
        );
    }

    function removerTarefa(id) {
        Alert.alert(
            "Remover tarefa",
            "Deseja remover esta tarefa?",
            [
                {
                    text: "Cancelar",
                    style: "cancel",
                },
                {
                    text: "Remover",
                    style: "destructive",
                    onPress: () => {
                        setTarefas((tarefasAtuais) =>
                            tarefasAtuais.filter(
                                (item) => item.id !== id
                            )
                        );
                    },
                },
            ]
        );
    }

    return (
        <View style={estilos.container}>
            <Text>Teste</Text>

            <Cabecalho />

            <View>
                <TextInput
                    placeholder="Digite a tarefa"
                    value={tarefa}
                    onChangeText={setTarefa}
                />
            </View>

            <TouchableOpacity onPress={adicionarTarefa}>
                <Text>Adicionar</Text>
            </TouchableOpacity>

            <View>
                <Text>
                    Lista das minhas tarefas
                </Text>

                <FlatList
                    data={tarefas}
                    keyExtractor={(item) => item.id}
                    renderItem={({ item }) => (
                        <ItemTarefa
                            tarefa={item}
                            aoConcluir={concluirTarefa}
                            aoRemover={removerTarefa}
                        />
                    )}
                    ListEmptyComponent={
                        <Text>
                            Nenhuma tarefa cadastrada
                        </Text>
                    }
                />
            </View>
        </View>
    );
}