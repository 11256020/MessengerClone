import { FlatList, KeyboardAvoidingView, Platform, StyleSheet, Text, TextInput, View } from 'react-native';
import { INITIAL_MESSAGES } from '../data/mockData';

export default function ChatDetailScreen({ route }) {
  // 接收上一頁傳來的聯絡人資料
  const { contact } = route.params;
  const messages = INITIAL_MESSAGES[contact.id] || [];

  const renderMessage = ({ item }) => {
    const isMe = item.senderId === 'me';

    return (
      <View style={[styles.messageRow, isMe ? styles.messageRowMe : styles.messageRowThem]}>
        {/* 如果是對方，顯示小頭像 */}
        {!isMe && <View style={[styles.smallAvatar, { backgroundColor: contact.accentColor }]} />}
        
        {/* 訊息氣泡 */}
        <View style={[styles.bubble, isMe ? styles.bubbleMe : styles.bubbleThem]}>
          <Text style={[styles.messageText, isMe ? styles.textMe : styles.textThem]}>
            {item.text}
          </Text>
        </View>
      </View>
    );
  };

  return (
    <KeyboardAvoidingView 
      style={styles.container} 
      behavior={Platform.OS === 'ios' ? 'padding' : undefined}
      keyboardVerticalOffset={90}
    >
      <FlatList
        data={messages}
        keyExtractor={item => item.id}
        renderItem={renderMessage}
        contentContainerStyle={styles.listContent}
        // 確保進入畫面時可以看到最新的訊息 (滑到底部)
        onContentSizeChange={(contentWidth, contentHeight) => {
           this.flatListRef?.scrollToEnd({ animated: false });
        }}
        ref={(ref) => { this.flatListRef = ref; }}
      />
      
      {/* 底部輸入框區域 (視覺裝飾用) */}
      <View style={styles.inputContainer}>
        <TextInput 
          style={styles.textInput} 
          placeholder="發送訊息..." 
          placeholderTextColor="#888"
        />
      </View>
    </KeyboardAvoidingView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#fff' },
  listContent: { padding: 15 },
  messageRow: { flexDirection: 'row', marginBottom: 12, alignItems: 'flex-end' },
  messageRowMe: { justifyContent: 'flex-end' },
  messageRowThem: { justifyContent: 'flex-start' },
  smallAvatar: { width: 28, height: 28, borderRadius: 14, marginRight: 8 },
  bubble: { maxWidth: '75%', paddingVertical: 10, paddingHorizontal: 14, borderRadius: 18 },
  bubbleMe: { backgroundColor: '#0084ff', borderBottomRightRadius: 4 }, // Messenger 藍
  bubbleThem: { backgroundColor: '#e4e6eb', borderBottomLeftRadius: 4 }, // 灰色
  messageText: { fontSize: 15, lineHeight: 20 },
  textMe: { color: '#fff' },
  textThem: { color: '#050505' },
  inputContainer: { 
    flexDirection: 'row', 
    padding: 10, 
    borderTopWidth: 1, 
    borderTopColor: '#eee',
    backgroundColor: '#fff',
    paddingBottom: Platform.OS === 'ios' ? 20 : 10
  },
  textInput: { 
    flex: 1, 
    backgroundColor: '#f0f2f5', 
    borderRadius: 20, 
    paddingHorizontal: 15, 
    paddingVertical: 10, 
    fontSize: 16 
  }
});
