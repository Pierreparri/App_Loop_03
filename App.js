import React from 'react';
import { View, Text, Image, ScrollView } from 'react-native';

export default function App() {
  const investimentos = [
    { id: 1, nome: 'Bitcoin', tipo: 'Cripto', nivel: 'Alta', foto: 'https://cdn-icons-png.flaticon.com/512/5968/5968260.png' },
    { id: 2, nome: 'Tesouro Direto', tipo: 'Renda Fixa', nivel: 'Média', foto: 'https://cdn-icons-png.flaticon.com/512/2489/2489756.png' },
    { id: 3, nome: 'Ações Itaú', tipo: 'Renda Variável', nivel: 'Alta', foto: 'https://cdn-icons-png.flaticon.com/512/2830/2830284.png' },
    { id: 4, nome: 'Fundo Imobiliário', tipo: 'FIIs', nivel: 'Baixa', foto: 'https://cdn-icons-png.flaticon.com/512/602/602182.png' },
    { id: 5, nome: 'Ethereum', tipo: 'Cripto', nivel: 'Alta', foto: 'https://cdn-icons-png.flaticon.com/512/7063/7063079.png' },
    { id: 6, nome: 'CDB Bradesco', tipo: 'Renda Fixa', nivel: 'Média', foto: 'https://cdn-icons-png.flaticon.com/512/2830/2830284.png' },
    { id: 7, nome: 'Ações Apple', tipo: 'Stocks (EUA)', nivel: 'Alta', foto: 'https://cdn-icons-png.flaticon.com/512/179/179309.png' },
    { id: 8, nome: 'ETF S&P 500', tipo: 'Índices', nivel: 'Média', foto: 'https://cdn-icons-png.flaticon.com/512/4222/4222025.png' },
    { id: 9, nome: 'Reserva Emergência', tipo: 'Liquidez', nivel: 'Crítica', foto: 'https://cdn-icons-png.flaticon.com/512/2953/2953363.png' },
    { id: 10, nome: 'Ações Petrobras', tipo: 'Dividendos', nivel: 'Média', foto: 'https://cdn-icons-png.flaticon.com/512/2108/2108625.png' },
  ];

  return (
    <View style={{ flex: 1, backgroundColor: '#fff' }}>
      
      {/* Cabeçalho */}
      <View style={{ backgroundColor: '#8B0000', padding: 30, alignItems: 'center' }}>
        <Text style={{ color: '#fff', fontSize: 20, fontWeight: 'bold' }}>LAÇOS DE REPETIÇÃO</Text>
        <Image 
          source={{ uri: 'https://cdn-icons-png.flaticon.com/512/2168/2168393.png' }} 
          style={{ width: 50, height: 50, marginVertical: 10 }} 
        />
        <Text style={{ color: '#FFD700', fontWeight: 'bold' }}>DSV MOBILE</Text>
      </View>

      {/* Área de Scroll */}
      <ScrollView style={{ flex: 1, padding: 15 }}>
        {investimentos.map((item) => (
          <View key={item.id} style={{ backgroundColor: '#87CEEB', flexDirection: 'row', padding: 15, marginBottom: 12, borderRadius: 5, alignItems: 'center' }}>
            <Image source={{ uri: item.foto }} style={{ width: 60, height: 60, borderRadius: 30, backgroundColor: '#fff', marginRight: 15 }} />
            
            <View style={{ flex: 1 }}>
              <View style={{ flexDirection: 'row' }}>
                <Text style={{ fontSize: 14, color: '#333' }}>Nome: </Text>
                <Text style={{ fontSize: 14, fontWeight: 'bold', color: '#000' }}>{item.nome}</Text>
              </View>
              <View style={{ flexDirection: 'row' }}>
                <Text style={{ fontSize: 14, color: '#333' }}>Tipo: </Text>
                <Text style={{ fontSize: 14, fontWeight: 'bold', color: '#000' }}>{item.tipo}</Text>
              </View>
              <View style={{ flexDirection: 'row' }}>
                <Text style={{ fontSize: 14, color: '#333' }}>Nível: </Text>
                <Text style={{ fontSize: 14, fontWeight: 'bold', color: '#000' }}>{item.nivel}</Text>
              </View>
            </View>
          </View>
        ))}
        <View style={{ height: 30 }} />
      </ScrollView>
      <View style={{ backgroundColor: '#8B0000', padding: 15, flexDirection: 'row', justifyContent: 'space-between' }}>
        <Text style={{ color: '#FFD700', fontSize: 12 }}>Pedro & João</Text>
        <Text style={{ color: '#FFD700', fontSize: 12 }}>03/2026</Text>
      </View>
      
    </View>
  );
}