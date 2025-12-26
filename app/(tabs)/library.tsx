import { View, Text, StyleSheet, FlatList, Image, Dimensions, TouchableOpacity } from 'react-native';
import { useRouter, Stack } from 'expo-router';
import { NOVEL_DATA } from '@/constants/Data';

const { width } = Dimensions.get('window');
const itemWidth = (width / 2) - 25;

export default function LibraryScreen() {
  const router = useRouter();

  // --- FUNGSI NAVIGASI DENGAN KIRIM DATA LENGKAP ---
  const goToDetail = (item: any) => {
    router.push({
      pathname: "/reader/[id]", // Sesuaikan dengan folder tujuan kamu (contoh: reader/[id])
      params: { 
        id: item.id,
        title: item.title,
        author: item.author,
        description: item.description || "Deskripsi tidak tersedia.",
        cover: typeof item.cover === 'string' ? item.cover : ''
      }
    });
  };

  return (
    <View style={styles.container}>
      <Stack.Screen options={{ headerShown: false }} />

      <View style={styles.headerArea}>
        <Text style={styles.welcomeText}>Halo, Pembaca!</Text>
        <Text style={styles.header}>Koleksi Saya</Text>
      </View>
      
      <FlatList
        data={NOVEL_DATA}
        numColumns={2}
        keyExtractor={(item) => item.id}
        contentContainerStyle={styles.listContent}
        showsVerticalScrollIndicator={false}
        renderItem={({ item }) => {
          const progressValue = item.progress || 0.5; 
          
          return (
            <TouchableOpacity 
              style={styles.bookCard}
              activeOpacity={0.9}
              // --- PANGGIL FUNGSI NAVIGASI DI SINI ---
              onPress={() => goToDetail(item)}
            >
              <View style={styles.imageWrapper}>
                <Image 
                  source={typeof item.cover === 'string' ? { uri: item.cover } : item.cover} 
                  style={styles.cover} 
                  resizeMode="cover"
                />
                <View style={styles.badge}>
                  <Text style={styles.badgeText}>{Math.round(progressValue * 100)}%</Text>
                </View>
              </View>

              <View style={styles.infoContainer}>
                <Text style={styles.bookTitle} numberOfLines={1}>{item.title}</Text>
                <Text style={styles.authorText}>{item.author || 'Penulis'}</Text>
                
                <View style={styles.progressRow}>
                  <View style={styles.progressTrack}>
                    <View style={[styles.progressBar, { width: `${progressValue * 100}%` }]} />
                  </View>
                </View>
              </View>
            </TouchableOpacity>
          );
        }}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#FDFBF0' },
  headerArea: { paddingTop: 60, paddingHorizontal: 25, marginBottom: 15 },
  welcomeText: { fontSize: 14, color: '#6B7D71', fontWeight: '600', textTransform: 'uppercase', letterSpacing: 1 },
  header: { fontSize: 32, fontWeight: '900', color: '#1A1A1A', marginTop: 4 },
  listContent: { paddingHorizontal: 15, paddingBottom: 40 },
  bookCard: { width: itemWidth, marginHorizontal: 10, marginBottom: 25 },
  imageWrapper: { backgroundColor: '#FFF', borderRadius: 20, shadowColor: '#000', shadowOffset: { width: 0, height: 10 }, shadowOpacity: 0.15, shadowRadius: 10, elevation: 8, position: 'relative' },
  cover: { width: '100%', height: 240, borderRadius: 20 },
  badge: { position: 'absolute', bottom: 10, right: 10, backgroundColor: 'rgba(26, 26, 26, 0.8)', paddingHorizontal: 8, paddingVertical: 4, borderRadius: 8 },
  badgeText: { color: '#FFF', fontSize: 10, fontWeight: 'bold' },
  infoContainer: { marginTop: 12, paddingHorizontal: 5 },
  bookTitle: { fontSize: 16, fontWeight: '800', color: '#1A1A1A' },
  authorText: { fontSize: 12, color: '#777', fontWeight: '500', marginTop: 2 },
  progressRow: { marginTop: 10 },
  progressTrack: { height: 6, backgroundColor: '#E5E5E5', borderRadius: 10, overflow: 'hidden' },
  progressBar: { height: '100%', backgroundColor: '#6B7D71', borderRadius: 10 }
}); 