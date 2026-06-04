import { StatusBar } from 'expo-status-bar';
import { StyleSheet, Text, View, TextInput, TouchableOpacity, Image, Modal } from 'react-native';
import React, { useState, useContext } from 'react';
import AsyncStorage from '@react-native-async-storage/async-storage';

const Login = ({ navigation }) => {

  const [email, setEmail] = useState('');
  const [password, setSenha] = useState('');
  const [modalVisible, setModalVisible] = useState(false);
  const [Message, setMessage] = useState('');
  const [error, setError] = useState(false);

  const fazerLogin = async () => {

    if (!email || !password) {
      setMessage('Preencha todos os campos');
      setError(true);
      setModalVisible(true);
      return;
    }

    try {
      const response = await fetch('http://185.217.125.219:3000/api/v1/auth/login', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json'
        },
        body: JSON.stringify({
          email: email,
          password: password,
          accessMode: 'APP',
          appId: 1
        })
      });

      const data = await response.json();

      console.log(data);

      if (response.ok) {
        await AsyncStorage.setItem('token', data.access_token);
        await AsyncStorage.setItem('user', JSON.stringify(data.user));

        setMessage(data.message || 'Sucesso ao realizar o login');
        setError(false);
        setModalVisible(true);

      } else {
        setMessage(data.message || 'Erro ao fazer login');
        setError(true);
        setModalVisible(true);
      }

    } catch (error) {
      setMessage('Erro de conexão com o servidor');
      setError(true);
      setModalVisible(true);
    }
  };

  return (
    <View style={styles.container}>
      <StatusBar style="dark" />

      <View style={styles.containerLogin}>

        <Image
          source={require('../assets/UnifaeCare.jpg')}
          style={styles.logo}
        />

        <Text style={styles.title}>Bem-vindo ao UNIFAE Care</Text>
        <Text style={styles.subtitle}>
          Entre com suas credenciais para continuar.
        </Text>

        <Text style={styles.label}>E-mail</Text>
        <TextInput
          style={styles.input}
          placeholder="nome@exemplo.com.br"
          onChangeText={setEmail}
        />

        <Text style={styles.label}>Senha</Text>
        <TextInput
          style={styles.input}
          placeholder="••••••••"
          secureTextEntry
          onChangeText={setSenha}
        />

        <TouchableOpacity onPress={() => navigation.navigate('Recuperar Senha')}>
          <Text style={styles.link}>RECUPERAR SENHA</Text>
        </TouchableOpacity>

        <TouchableOpacity style={styles.button} onPress={fazerLogin}>
          <Text style={styles.buttonText}>Entrar →</Text>
        </TouchableOpacity>

        <View style={styles.footer}>
          <Text style={styles.footerText}>Não possui uma conta?</Text>
          <Text style={styles.footerLink}>Cadastre-se agora</Text>
        </View>
      </View>

      <Text style={styles.copy}>
        © 2024 UNIFAE CARE. CLINICAL EDITORIAL SYSTEM.
      </Text>

      <View style={styles.bottomLinks}>
        <Text>PRIVACIDADE</Text>
        <Text>TERMOS</Text>
        <Text>ACESSIBILIDADE</Text>
      </View>

      <Modal transparent animationType="fade" visible={modalVisible}>
        <View style={styles.ModalContainer}>
          <View style={styles.errorBox}>
            <Text style={[
              styles.errorTitle,
              { color: error ? '#a94442' : 'green' }
            ]}>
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
                  navigation.replace('AceitarTermo');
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

export default Login;

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: 'space-between',
    backgroundColor: '#f2f2f2',
    padding: 20,
  },

  containerLogin: {
    flex: 1,
    justifyContent: 'center'
  },

  logo: {
    width: 100,
    height: 100,
    alignSelf: 'center',
    marginBottom: 30,
  },

  title: {
    fontSize: 16,
    fontWeight: 'bold',
    textAlign: 'center',
    marginBottom: 10
  },

  subtitle: {
    textAlign: 'center',
    marginBottom: 50,
    color: '#555',
  },

  label: {
    marginBottom: 5,
    color: '#333',
  },

  input: {
    backgroundColor: '#ddd',
    borderRadius: 10,
    padding: 15,
    marginBottom: 25,
  },

  link: {
    color: 'green',
    textAlign: 'right',
    marginBottom: 20,
  },

  button: {
    backgroundColor: 'green',
    padding: 15,
    borderRadius: 10,
    alignItems: 'center',
    marginBottom: 30,
  },

  buttonText: {
    color: '#fff',
    fontSize: 16,
    fontWeight: 'bold',
  },

  footer: {
    alignItems: 'center',
    marginTop: 60,
  },

  footerText: {
    color: '#555',
  },

  footerLink: {
    color: 'green',
    fontWeight: 'bold',
    marginTop: 10,
  },

  copy: {
    textAlign: 'center',
    fontSize: 12,
    color: '#777',
    marginTop: 10,
  },

  bottomLinks: {
    flexDirection: 'row',
    justifyContent: 'space-around',
    marginTop: 10,
  },

  // Modal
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
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.2,
    shadowRadius: 5,
    elevation: 5, 
  },

  errorTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#a94442',
    marginBottom: 10,
  },

  errorText: {
    fontSize: 14,
    color: '#555',
    textAlign: 'center',
    marginBottom: 15,
  },

  errorButton: {
    backgroundColor: '#a94442',
    paddingVertical: 10,
    paddingHorizontal: 20,
    borderRadius: 8,
  },

  errorButtonText: {
    color: '#fff',
    fontWeight: 'bold',
  },
});