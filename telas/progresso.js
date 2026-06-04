import React from 'react';
import { StyleSheet, Text, View, TouchableOpacity, ScrollView } from 'react-native';
import { Ionicons, MaterialIcons, Feather } from '@expo/vector-icons';

const Progresso = ({ navigation }) => {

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

  return (
    <View style={styles.container}>

      <ScrollView
        showsVerticalScrollIndicator={false}
        contentContainerStyle={{ paddingBottom: 100 }}
      >
        
        <View style={styles}>
          <Text style={styles.title}>Minha Evolução</Text>
          <Text style={styles.subtitle}>
            Acompanhe seu progresso durante o tratamento.
          </Text>

          <View style={styles.card}>
            <Text style={styles.cardTitle}>Nível de Dor</Text>

            <View style={styles.row}>
              <Text style={styles.label}>Semana 1</Text>
              <Text style={styles.value}>8/10</Text>
            </View>

            <View style={styles.row}>
              <Text style={styles.label}>Semana 2</Text>
              <Text style={styles.value}>5/10</Text>
            </View>

            <View style={styles.row}>
              <Text style={styles.label}>Semana 3</Text>
              <Text style={styles.value}>2/10</Text>
            </View>
          </View>

          <View style={styles.card}>
            <Text style={styles.cardTitle}>Mobilidade</Text>

            <Text style={styles.progressText}>85%</Text>

            <View style={styles.progressBar}>
              <View style={styles.progressFill} />
            </View>

            <Text style={styles.smallText}>
              Excelente evolução na articulação.
            </Text>
          </View>

          <View style={styles.card}>
            <Text style={styles.cardTitle}>Exercícios Concluídos</Text>

            <Text style={styles.progressText}>24 de 30</Text>

            <View style={styles.progressBar}>
              <View style={[styles.progressFill, { width: '80%' }]} />
            </View>
          </View>

          <View style={styles.card}>
            <Text style={styles.cardTitle}>Meta Atual</Text>

            <Text style={styles.goal}>
              ✔ Completar 30 exercícios esta semana
            </Text>
          </View>

          <View style={styles.card}>
            <Text style={styles.cardTitle}>
              Feedback do Fisioterapeuta
            </Text>

            <Text style={styles.feedback}>
              “Você apresentou ótima melhora nos movimentos.
              Continue realizando os alongamentos diariamente.”
            </Text>
          </View>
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
            <Ionicons name="calendar-outline" size={20} color="#999" />
            <Text style={styles.navText}>Relatos</Text>
          </TouchableOpacity>

          <TouchableOpacity style={styles.navItem} onPress={alterarProgresso}>
            <Ionicons name="stats-chart" size={20} color="green" />
            <Text style={styles.active}>Progresso</Text>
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

export default Progresso;

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#f2f2f2',
    padding: 20,
  },

  title: {
    fontSize: 24,
    fontWeight: 'bold',
    marginTop: 30,
    marginBottom: 10,
    color: '#222',
  },

  subtitle: {
    color: '#555',
    marginBottom: 25,
  },

  card: {
    backgroundColor: '#fff',
    borderRadius: 15,
    padding: 20,
    marginBottom: 20,

    shadowColor: '#000',
    shadowOffset: {
      width: 0,
      height: 2,
    },

    shadowOpacity: 0.1,
    shadowRadius: 4,

    elevation: 4,
  },

  cardTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    marginBottom: 15,
    color: 'green',
  },

  row: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: 10,
  },

  label: {
    color: '#555',
  },

  value: {
    fontWeight: 'bold',
    color: '#222',
  },

  progressText: {
    fontSize: 26,
    fontWeight: 'bold',
    color: 'green',
    marginBottom: 15,
  },

  progressBar: {
    height: 12,
    backgroundColor: '#ddd',
    borderRadius: 10,
    overflow: 'hidden',
  },

  progressFill: {
    width: '85%',
    height: '100%',
    backgroundColor: 'green',
  },

  smallText: {
    marginTop: 10,
    color: '#666',
  },

  goal: {
    color: '#333',
    fontSize: 16,
  },

  feedback: {
    color: '#555',
    lineHeight: 22,
  },

  button: {
    backgroundColor: 'green',
    padding: 15,
    borderRadius: 12,
    alignItems: 'center',
    marginBottom: 40,
  },

  buttonText: {
    color: '#fff',
    fontWeight: 'bold',
    fontSize: 16,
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
});