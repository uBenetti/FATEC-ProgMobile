import { View, Text, TouchableOpacity } from "react-native";
import estilos from "../estilos/estilos";

export default function ItemTarefa({
    tarefa,
    aoConcluir,
    aoRemover,
}) {
    return (
        <View style={estilos.itemTarefa}>
            <TouchableOpacity
                style={estilos.areaTarefa}
                onPress={() => aoConcluir(tarefa.id)}
            >
                <View style={estilos.tarefaConteudo}>
                    {tarefa.concluida && (
                        <Text style={estilos.check}>✔</Text>
                    )}

                    <Text
                        style={
                            tarefa.concluida
                                ? estilos.tarefaConcluida
                                : estilos.tarefa
                        }
                    >
                        {tarefa.descricao}
                    </Text>
                </View>
            </TouchableOpacity>

            <TouchableOpacity
                onPress={() => aoRemover(0)}
            >
                <Text style={estilos.textoExcluir}>
                    Excluir
                </Text>
            </TouchableOpacity>
        </View>
    );
}