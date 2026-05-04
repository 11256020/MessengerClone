import { FlatList, StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import { CONTACTS, INITIAL_MESSAGES } from '../data/mockData'; // 引入你的資料檔

export default function ChatListScreen({ navigation }) {
  const renderItem = ({ item }) => {
    // 找出這個聯絡人的所有訊息，並取得最後一則
    const messages = INITIAL_MESSAGES[item.id] || [];
    const lastMessage = messages.length > 0 ? messages[messages.length - 1].text : '沒有新訊息';

    return (
      <TouchableOpacity 
        style={styles.chatItem}
        // 將整個聯絡人資料當作參數傳到下一頁
        onPress={() => navigation.navigate('ChatDetail', { contact: item })}
      >
        <View>
          {/* 大頭貼，使用資料中的 accentColor 作為背景色 */}
          <View style={[styles.avatar, { backgroundColor: item.accentColor }]} />
          {/* 線上狀態綠點 */}
          {item.isOnline && <View style={styles.onlineDot} />}
        </View>

        <View style={styles.textContainer}>
          <Text style={styles.name}>{item.name}</Text>
          <Text style={styles.message} numberOfLines={1}>{lastMessage}</Text>
        </View>
      </TouchableOpacity>
    );
  };

  return (
    <View style={styles.container}>
      <FlatList
        data={CONTACTS}
        keyExtractor={item => item.id}
        renderItem={renderItem}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#fff' },
  chatItem: { flexDirection: 'row', padding: 15, borderBottomWidth: 1, borderBottomColor: '#f0f0f0', alignItems: 'center' },
  avatar: { width: 56, height: 56, borderRadius: 28, marginRight: 15 },
  onlineDot: {
    position: 'absolute',
    right: 15,
    bottom: 2,
    width: 14,
    height: 14,
    borderRadius: 7,
    backgroundColor: '#31a24c', // Messenger 的綠色
    borderWidth: 2,
    borderColor: '#fff',
  },
  textContainer: { flex: 1, justifyContent: 'center' },
  name: { fontSize: 16, fontWeight: '600', color: '#050505', marginBottom: 4 },
  message: { fontSize: 14, color: '#65676B' },
});
