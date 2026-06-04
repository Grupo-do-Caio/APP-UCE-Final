import { StatusBar } from 'expo-status-bar';
import {
  StyleSheet,
  Text,
  View,
  TouchableOpacity,
  Image,
  TextInput,
  ScrollView,
  Modal
} from 'react-native';

import React, { useState } from 'react';

import {
  Ionicons,
  MaterialCommunityIcons
} from '@expo/vector-icons';

const Feedback = ({ navigation }) => {

  const [selectedLevel, setSelectedLevel] = useState(5);
  const [observacao, setObservacao] = useState('');

  const [modalVisible, setModalVisible] = useState(false);
  const [Message, setMessage] = useState('');
  const [error, setError] = useState(false);

  const niveis = [
    {
      id: 0,
      titulo: 'Sem Dor/Esforço',
      descricao: 'Absolutamente confortável',
      emoji: '😊'
    },
    {
      id: 2,
      titulo: 'Leve',
      descricao: 'Atividade tranquila e sustentável',
      emoji: '🙂'
    },
    {
      id: 5,
      titulo: 'Moderado',
      descricao: 'Senti o esforço, mas sem dor',
      emoji: '😐'
    },
    {
      id: 8,
      titulo: 'Intenso',
      descricao: 'Exigiu bastante concentração',
      emoji: '😣'
    },
    {
      id: 10,
      titulo: 'Exaustão',
      descricao: 'Limite físico atingido',
      emoji: '😫'
    }
  ];

  async function salvarFeedback() {

    if (!observacao || observacao.trim().length === 0) {
      setMessage('Por favor, preencha as observações antes de enviar o feedback.');
      setError(true);
      setModalVisible(true);
      return;
    }

    try {

      console.log({
        effortLevel: selectedLevel,
        notes: observacao
      });

      setMessage('Feedback enviado com sucesso');
      setError(false);
      setModalVisible(true);

    } catch (error) {

      setMessage('Erro ao enviar feedback');
      setError(true);
      setModalVisible(true);
    }
  }

  return (

    <View style={styles.container}>

      <StatusBar style="dark" />

      <ScrollView
        showsVerticalScrollIndicator={false}
        contentContainerStyle={styles.scroll}
      >

        <Text style={styles.finishText}>
          SESSÃO FINALIZADA
        </Text>

        <Text style={styles.title}>
          Como você se sente?
        </Text>

        <Text style={styles.subtitle}>
          Avalie seu nível de dor e esforço após
          o exercício para que possamos ajustar
          seu plano.
        </Text>

        {/* NIVEIS */}
        <View style={styles.levelsContainer}>

          {niveis.map((item) => {

            const ativo = selectedLevel === item.id;

            return (

              <TouchableOpacity
                key={item.id}
                style={[
                  styles.levelCard,
                  ativo && styles.levelCardActive
                ]}
                onPress={() =>
                  setSelectedLevel(item.id)
                }
              >

                <View style={styles.levelLeft}>

                  <View style={styles.emojiBox}>
                    <Text style={styles.emoji}>
                      {item.emoji}
                    </Text>
                  </View>

                  <View>

                    <Text
                      style={[
                        styles.levelTitle,
                        ativo &&
                          styles.levelTitleActive
                      ]}
                    >
                      {item.titulo}
                    </Text>

                    <Text style={styles.levelDescription}>
                      {item.descricao}
                    </Text>

                  </View>

                </View>

                <Text
                  style={[
                    styles.levelValue,
                    ativo &&
                      styles.levelValueActive
                  ]}
                >
                  {item.id}
                </Text>

              </TouchableOpacity>
            );
          })}

        </View>

        {/* OBSERVACOES */}
        <View style={styles.observationContainer}>

          <Text style={styles.observationTitle}>
            Observações Adicionais
          </Text>

          <TextInput
            style={styles.input}
            placeholder="Descreva qualquer desconforto específico ou comentário sobre os exercícios de hoje..."
            multiline={true}
            value={observacao}
            onChangeText={setObservacao}
            textAlignVertical="top"
          />

        </View>

      </ScrollView>

      <TouchableOpacity
        style={styles.button}
        onPress={salvarFeedback}
      >

        <Text style={styles.buttonText}>
          Salvar Feedback
        </Text>

      </TouchableOpacity>

      {/* MODAL */}
      <Modal
        transparent={true}
        animationType="fade"
        visible={modalVisible}
      >

        <View style={styles.ModalContainer}>

          <View style={styles.errorBox}>

            <Text
              style={[
                styles.errorTitle,
                {
                  color:
                    error
                      ? '#a94442'
                      : 'green'
                }
              ]}
            >
              {error ? 'Erro' : 'Sucesso'}
            </Text>

            <Text style={styles.errorText}>
              {Message}
            </Text>

            <TouchableOpacity
              style={[
                styles.errorButton,
                {
                  backgroundColor:
                    error ? '#a94442' : 'green'
                }
              ]}
              onPress={() => {

                setModalVisible(false);

                if (!error) {
                  navigation.replace('Home');
                }

              }}
            >
              <Text style={styles.errorButtonText}>
                Fechar
              </Text>
            </TouchableOpacity>
          </View>
        </View>
      </Modal>
    </View>
  );
};

export default Feedback;

const styles = StyleSheet.create({

  container: {
    flex: 1,
    backgroundColor: '#f5f5f5',
  },

  scroll: {
    padding: 18,
    paddingBottom: 140,
  },

  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginTop: 10,
  },

  headerTitle: {
    fontSize: 16,
    fontWeight: '600',
    color: 'green',
  },

  logoSmall: {
    width: 34,
    height: 34,
    borderRadius: 50,
  },

  finishText: {
    marginTop: 35,
    textAlign: 'center',
    letterSpacing: 2,
    fontSize: 12,
    color: 'green',
  },

  title: {
    marginTop: 12,
    fontSize: 38,
    fontWeight: 'bold',
    textAlign: 'center',
    color: '#111',
    lineHeight: 42,
  },

  subtitle: {
    marginTop: 18,
    textAlign: 'center',
    fontSize: 16,
    lineHeight: 28,
    color: '#666',
    paddingHorizontal: 12,
  },

  levelsContainer: {
    marginTop: 30,
    gap: 14,
  },

  levelCard: {
    backgroundColor: '#efefef',
    borderRadius: 18,
    padding: 18,
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    borderWidth: 1.5,
    borderColor: 'transparent',
  },

  levelCardActive: {
    borderColor: '#8ecf87',
    backgroundColor: '#f7fff7',
  },

  levelLeft: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 14,
    flex: 1,
  },

  emojiBox: {
    width: 48,
    height: 48,
    borderRadius: 14,
    backgroundColor: '#e2e2e2',
    justifyContent: 'center',
    alignItems: 'center',
  },

  emoji: {
    fontSize: 24,
  },

  levelTitle: {
    fontSize: 18,
    fontWeight: '600',
    color: '#111',
  },

  levelTitleActive: {
    color: '#116b1c',
  },

  levelDescription: {
    marginTop: 4,
    fontSize: 13,
    color: '#666',
    width: 180,
  },

  levelValue: {
    fontSize: 28,
    fontWeight: 'bold',
    color: '#b7b7b7',
  },

  levelValueActive: {
    color: '#116b1c',
  },

  observationContainer: {
    marginTop: 28,
    backgroundColor: '#ececec',
    borderRadius: 18,
    padding: 18,
  },

  observationTitle: {
    fontSize: 16,
    fontWeight: '600',
    color: '#111',
    marginBottom: 12,
  },

  input: {
    backgroundColor: '#fff',
    borderRadius: 14,
    minHeight: 120,
    padding: 16,
    fontSize: 15,
    color: '#111',
  },

  tipContainer: {
    marginTop: 35,
    backgroundColor: '#dcdcdc',
    borderRadius: 20,
    padding: 28,
    alignItems: 'center',
  },

  tipLogo: {
    width: 150,
    height: 70,
    resizeMode: 'contain',
  },

  tipText: {
    marginTop: 14,
    fontSize: 16,
    fontWeight: '600',
    color: '#fff',
  },

  button: {
    position: 'absolute',
    bottom: 20,
    left: 18,
    right: 18,
    backgroundColor: '#0d7a18',
    paddingVertical: 18,
    borderRadius: 16,
    alignItems: 'center',
    elevation: 4,
  },

  buttonText: {
    color: '#fff',
    fontSize: 18,
    fontWeight: 'bold',
  },

  // MODAL
  ModalContainer: {
    flex: 1,
    backgroundColor: 'rgba(0,0,0,0.5)',
    justifyContent: 'center',
    alignItems: 'center',
  },

  errorBox: {
    backgroundColor: '#fff',
    padding: 20,
    borderRadius: 15,
    width: '80%',
    alignItems: 'center',
  },

  errorTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    marginBottom: 10,
  },

  errorText: {
    fontSize: 14,
    color: '#555',
    textAlign: 'center',
    marginBottom: 15,
  },

  errorButton: {
    paddingVertical: 10,
    paddingHorizontal: 20,
    borderRadius: 8,
  },

  errorButtonText: {
    color: '#fff',
    fontWeight: 'bold',
  },
});