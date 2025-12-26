import { View, Text, Image, StyleSheet, TouchableOpacity } from 'react-native';
import { Link } from 'expo-router';

export default function BookCard({ book }: { book: any }) {
  return (
    <Link href={`/reader/${book.id}`} asChild>
      <TouchableOpacity style={styles.card}>
        <Image source={{ uri: book.cover }} style={styles.cover} />
        <View style={styles.info}>
          <Text style={styles.title}>{book.title}</Text>
          <Text style={styles.author}>{book.author}</Text>
          <View style={styles.progressBar}>
            <View style={[styles.progress, { width: `${book.progress * 100}%` }]} />
          </View>
        </View>
      </TouchableOpacity>
    </Link>
  );
}

const styles = StyleSheet.create({
  card: { flexDirection: 'row', marginBottom: 15, backgroundColor: '#fff', borderRadius: 10, padding: 10, elevation: 2 },
  cover: { width: 70, height: 100, borderRadius: 5 },
  info: { marginLeft: 15, flex: 1, justifyContent: 'center' },
  title: { fontSize: 16, fontWeight: 'bold' },
  author: { fontSize: 14, color: '#666', marginBottom: 10 },
  progressBar: { height: 5, backgroundColor: '#eee', borderRadius: 5 },
  progress: { height: 5, backgroundColor: '#2ecc71', borderRadius: 5 },
});