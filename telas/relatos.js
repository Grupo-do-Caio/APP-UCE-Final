import { StatusBar } from 'expo-status-bar';
import { StyleSheet, Text, View, ScrollView, TouchableOpacity } from 'react-native'
import { Ionicons, MaterialIcons, Feather } from '@expo/vector-icons';

import React, { useState } from 'react';

const Relatos = ({ navigation }) => {

  const [diaAberto, setDiaAberto] = useState(null);

  function alterarParaPerfil() {
    navigation.navigate('Perfil');
  }

  function alterarParaRelatos() {
    navigation.navigate('Relatos');
  }

  function alterarProgresso() {
    navigation.navigate('Progresso');
  }

  function alterarHome() {
    navigation.navigate('Home');
  }

  const relatosPorDia = [
  {
    data: '18/05/2026',
    exercicios: [
      {
        id: 1,
        nome: 'Alongamento Cervical',
        dor: 2,
        status: 'Leve',
        comentario: 'Pouco desconforto após o exercício.',
        horario: '08:30',
      },
      {
        id: 2,
        nome: 'Mobilidade de Ombro',
        dor: 1,
        status: 'Leve',
        comentario: 'Executado sem dificuldades.',
        horario: '14:20',
      },
      {
        id: 3,
        nome: 'Rotação de Pescoço',
        dor: 3,
        status: 'Leve',
        comentario: 'Leve tensão muscular.',
        horario: '19:00',
      },
    ],
  },
  {
    data: '17/05/2026',
      exercicios: [
        {
          id: 4,
          nome: 'Alongamento Lombar',
          dor: 5,
          status: 'Moderado',
          comentario: 'Senti esforço na lombar.',
          horario: '10:00',
        },
        {
          id: 5,
          nome: 'Ponte Isométrica',
          dor: 4,
          status: 'Moderado',
          comentario: 'Exercício concluído normalmente.',
          horario: '17:15',
        },
      ],
    },
  ];

  const renderCor = (dor) => {
    if (dor <= 3) return 'green';
    if (dor <= 6) return '#e6b800';
    return '#d9534f';
  };

  return (
    <View style={styles.container}>
      <ScrollView
        showsVerticalScrollIndicator={false}
        contentContainerStyle={{ paddingBottom: 100 }}
      >

        <StatusBar style="dark" />

        <View style={styles.header}>

          <Text style={styles.title}>
            Evolução do Paciente
          </Text>

          <Text style={styles.subtitle}>
            Acompanhe seus últimos feedbacks e sua recuperação.
          </Text>

        </View>

        <View style={styles.resumeCard}>

          <Text style={styles.resumeTitle}>
            Resumo da Semana
          </Text>

          <View style={styles.resumeRow}>

            <View style={styles.resumeBox}>
              <Text style={styles.resumeNumber}>7</Text>
              <Text style={styles.resumeText}>
                Exercícios
              </Text>
            </View>

            <View style={styles.resumeBox}>
              <Text style={styles.resumeNumber}>3</Text>
              <Text style={styles.resumeText}>
                Feedbacks
              </Text>
            </View>

            <View style={styles.resumeBox}>
              <Text style={[styles.resumeNumber, { color: 'green' }]}>
                ↓ 60%
              </Text>

              <Text style={styles.resumeText}>
                Redução da dor
              </Text>
            </View>

          </View>

        </View>

        <View style={styles.historyContainer}>

        <Text style={styles.historyTitle}>
          Histórico Recente
        </Text>

        {relatosPorDia.map((dia, index) => {

          const totalDor =
            dia.exercicios.reduce(
              (acc, item) => acc + item.dor,
              0
            );

          const mediaDor =
            (totalDor / dia.exercicios.length).toFixed(1);

          const aberto = diaAberto === index;

          return (

            <View
              key={index}
              style={styles.dayContainer}
            >

              <TouchableOpacity
                style={styles.dayHeader}
                onPress={() =>
                  setDiaAberto(
                    aberto ? null : index
                  )
                }
              >

                <View>

                  <Text style={styles.dayTitle}>
                    {dia.data}
                  </Text>

                  <Text style={styles.dayInfo}>
                    {dia.exercicios.length} exercício(s)
                  </Text>

                  <Text style={styles.dayInfo}>
                    Dor média: {mediaDor}/10
                  </Text>

                </View>

                <Ionicons
                  name={
                    aberto
                      ? 'chevron-up'
                      : 'chevron-down'
                  }
                  size={24}
                  color="green"
                />

              </TouchableOpacity>

              {aberto && (

                <View style={styles.exercisesContainer}>

                  {dia.exercicios.map((item) => (

                    <View
                      key={item.id}
                      style={styles.historyCard}
                    >

                      <View style={styles.cardTop}>

                        <View>

                          <Text style={styles.exerciseName}>
                            {item.nome}
                          </Text>

                          <Text style={styles.exerciseTime}>
                            {item.horario}
                          </Text>

                        </View>

                        <View
                          style={[
                            styles.badge,
                            {
                              backgroundColor:
                                renderCor(item.dor),
                            },
                          ]}
                        >

                          <Text
                            style={styles.badgeText}
                          >
                            {item.status}
                          </Text>
                        </View>
                      </View>

                      <Text style={styles.historyPain}>
                        Dor registrada:
                        {' '}
                        {item.dor}/10
                      </Text>

                      <Text style={styles.historyText}>
                        {item.comentario}
                      </Text>
                    </View>
                  ))}
                </View>
              )}
            </View>
          );
        })}

      </View>
      </ScrollView>

      <View style={styles.bottomNav}>
        <TouchableOpacity style={styles.navItem} onPress={alterarHome}>
          <Ionicons name="home" size={20} color="#999" />
          <Text style={styles.navText}>Início</Text>
        </TouchableOpacity>

        <View style={styles.navItem}>
          <Ionicons name="barbell" size={20} color="#999" />
          <Text style={styles.navText}>Exercícios</Text>
        </View>

        <TouchableOpacity style={styles.navItem} onPress={alterarParaRelatos}>
          <Ionicons name="calendar-outline" size={20} color="green" />
          <Text style={styles.active}>Relatos</Text>
        </TouchableOpacity>

        <TouchableOpacity style={styles.navItem} onPress={alterarProgresso}>
          <Ionicons name="stats-chart" size={20} color="#999" />
          <Text style={styles.navText}>Progresso</Text>
        </TouchableOpacity>

        <TouchableOpacity
          style={styles.navItem}
          onPress={alterarParaPerfil}
        >
          <Ionicons name="person" size={20} color="#999" />
          <Text style={styles.navText}>Perfil</Text>
        </TouchableOpacity>
      </View>
    </View>
  );
};

export default Relatos;

const styles = StyleSheet.create({

  container: {
    flexGrow: 1,
    backgroundColor: '#f2f2f2',
    padding: 20,
  },

  header: {
    marginTop: 40,
    marginBottom: 25,
  },

  title: {
    fontSize: 26,
    fontWeight: 'bold',
    color: 'green',
    marginBottom: 8,
  },

  subtitle: {
    color: '#666',
    fontSize: 15,
    lineHeight: 22,
  },

  resumeCard: {
    backgroundColor: '#fff',
    padding: 20,
    borderRadius: 15,
    marginBottom: 30,
    elevation: 4,
  },

  resumeTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    marginBottom: 20,
    color: '#333',
  },

  resumeRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
  },

  resumeBox: {
    alignItems: 'center',
  },

  resumeNumber: {
    fontSize: 22,
    fontWeight: 'bold',
    color: '#333',
    marginBottom: 5,
  },

  resumeText: {
    color: '#666',
    fontSize: 13,
    textAlign: 'center',
  },

  historyContainer: {
    marginBottom: 30,
  },

  historyTitle: {
    fontSize: 20,
    fontWeight: 'bold',
    marginBottom: 15,
    color: '#333',
  },

  historyCard: {
    backgroundColor: '#fff',
    borderRadius: 15,
    padding: 18,
    marginBottom: 15,
    elevation: 3,
  },

  cardTop: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 12,
  },

  historyDate: {
    fontSize: 15,
    fontWeight: 'bold',
    color: 'green',
  },

  badge: {
    paddingHorizontal: 12,
    paddingVertical: 5,
    borderRadius: 20,
  },

  badgeText: {
    color: '#fff',
    fontWeight: 'bold',
    fontSize: 12,
  },

  historyPain: {
    color: '#333',
    marginBottom: 8,
    fontWeight: '600',
  },

  historyText: {
    color: '#666',
    lineHeight: 22,
  },

  // Navbar
  bottomNav: {
    position: 'absolute',
    bottom: 20,
    left: 20,
    right: 20,

    flexDirection: 'row',
    justifyContent: 'space-around',
    paddingVertical: 12,

    backgroundColor: '#fff',
    borderRadius: 20,

    elevation: 10,
    shadowColor: '#000', 
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.2,
    shadowRadius: 5,
  },

  navItem: {
    alignItems: 'center',
  },

  navText: {
    fontSize: 12,
    color: '#999',
  },

  dayContainer: {
  marginBottom: 20,
  },

  dayTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    color: 'green',
    marginBottom: 10,
  },

  exerciseName: {
    fontSize: 15,
    fontWeight: 'bold',
    color: '#333',
  },

  exerciseTime: {
    fontSize: 12,
    color: '#777',
    marginTop: 2,
  },

  dayHeader: {
    backgroundColor: '#fff',
    borderRadius: 15,
    padding: 18,

    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',

    elevation: 3,

    shadowColor: '#000',
    shadowOffset: {
      width: 0,
      height: 2,
    },
    shadowOpacity: 0.1,
    shadowRadius: 3,
  },

  dayInfo: {
    color: '#666',
    fontSize: 13,
    marginTop: 3,
  },

  exercisesContainer: {
    marginTop: 10,
  },
});