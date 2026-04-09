import React, { Component } from 'react';
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  Image
} from 'react-native';

export default class App extends Component {

  constructor(props) {
    super(props);
    this.state = {
      textoFrase: '',
      img: require('../../src/biscoito.png'),
      botaoDesabilitado: false,
      tempoRestante: 0,
    };

    this.timer = null;
    this.quebraBiscoito = this.quebraBiscoito.bind(this);

    this.frases = [
      'Siga os bons e aprenda com eles.', 
      'O bom-senso vale mais do que muito conhecimento.', 
      'O riso é a menor distância entre duas pessoas.', 
      'Deixe de lado as preocupações e seja feliz.',
      'Realize o óbvio, pense no improvável e conquiste o impossível.',
      'Acredite em milagres, mas não dependa deles.',
      'A maior barreira para o sucesso é o medo do fracasso.',
      'A vida trará coisas boas se tiver paciência.',
      'Demonstre amor e alegria em todas as oportunidades.',
      'Não compense na ira o que lhe falta na razão.',
      'Defeitos e virtudes são apenas dois lados da mesma moeda.',
      'A juventude não é uma época da vida, é um estado de espírito.'
    ];
  }

  formatarTempo(segundos) {
    const h = Math.floor(segundos / 3600);
    const m = Math.floor((segundos % 3600) / 60);
    const s = segundos % 60;
    return `${h.toString().padStart(2, '0')}:${m.toString().padStart(2, '0')}:${s.toString().padStart(2, '0')}`;
  }

  quebraBiscoito() {
    let numeroAleatorio = Math.floor(Math.random() * this.frases.length);

    this.setState({
      textoFrase: ' "' + this.frases[numeroAleatorio] + '" ',
      img: require('../../src/biscoitoAberto.png'),
      botaoDesabilitado: true,
      tempoRestante: 21600
    });
    this.timer = setInterval(() => {
      this.setState((state) => ({
        tempoRestante: state.tempoRestante - 1
      }), () => {
        if (this.state.tempoRestante <= 0) {
          clearInterval(this.timer);
          this.setState({
            botaoDesabilitado: false,
            img: require('../../src/biscoito.png'),
            textoFrase: '' 
          });
        }
      });
    }, 1000);
  }

  componentWillUnmount() {
    if (this.timer) {
      clearInterval(this.timer);
    }
  }

  render() {
    return (
      <View style={styles.container}> 
      
        <Image
          source={this.state.img}
          style={styles.img}
        />

        <Text style={styles.textoFrase}>{this.state.textoFrase}</Text>

        <TouchableOpacity 
          style={[styles.botao, this.state.botaoDesabilitado ? styles.botaoDesabilitado : null]} 
          onPress={this.quebraBiscoito}
          disabled={this.state.botaoDesabilitado}
        >
          <View style={styles.btnArea}>
            <Text style={[styles.btnTexto, this.state.botaoDesabilitado ? styles.btnTextoDesabilitado : null]}>
              {this.state.botaoDesabilitado ? `Aguarde ${this.formatarTempo(this.state.tempoRestante)}` : 'Quebrar Biscoito'}
            </Text>
          </View>
        </TouchableOpacity>  

      </View>    
    );
  }
}

const styles = StyleSheet.create({
  container:{
    flex:1,
    alignItems: 'center',
    justifyContent: 'center'
  },
  img:{
    width: 250,
    height: 250,
  },
  textoFrase:{
    fontSize: 20,
    color: '#dd7b22',
    margin: 30,
    fontStyle: 'italic',
    textAlign: 'center'
  },
  botao:{
    width: 230,
    height: 50,
    borderWidth: 2,
    borderColor: '#dd7b22',
    borderRadius: 25 
  },
  // Estilo extra para o botão quando estiver travado
  botaoDesabilitado: {
    borderColor: '#999999',
    backgroundColor: '#e6e6e6'
  },
  btnArea:{
    flex:1,
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'center'
  },
  btnTexto:{
    fontSize: 18,
    fontWeight: 'bold',
    color: '#dd7b22'
  },
  // Estilo extra para o texto do botão quando estiver travado
  btnTextoDesabilitado: {
    color: '#999999'
  }
});