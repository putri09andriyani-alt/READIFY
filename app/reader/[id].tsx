import { StyleSheet, ScrollView, View, Text, Image, Dimensions } from 'react-native';
import { useLocalSearchParams, Stack } from 'expo-router';

const { width } = Dimensions.get('window');

export default function ReaderDetailScreen() {
  // --- PERBAIKAN: Hook harus di dalam fungsi ini ---
  const { title, author, description, cover } = useLocalSearchParams();

  return (
    <ScrollView style={styles.container} bounces={false}>
      {/* Mengatur judul di header secara dinamis */}
      <Stack.Screen 
        options={{ 
          headerTitle: (title as string) || "Detail Novel",
          headerShown: true,
          headerStyle: { backgroundColor: '#6B7D71' },
          headerTintColor: '#fff'
        }} 
      />

      <View style={styles.header}>
        <View style={styles.imageWrapper}>
          {/* Menampilkan cover, jika tidak ada pakai gambar placeholder */}
          <Image 
            source={cover ? { uri: cover as string } : { uri: 'https://via.placeholder.com/150' }} 
            style={styles.coverImage} 
          />
        </View>
        
        <Text style={styles.titleText}>{title}</Text>
        <Text style={styles.authorText}>Karya: {author}</Text>
      </View>

      <View style={styles.content}>
        <Text style={styles.sectionTitle}>Sinopsis</Text>
        
        {/* Teks Deskripsi yang panjang */}
        <Text style={styles.descriptionText}>
          {description || "Deskripsi untuk novel ini belum tersedia."}
        </Text>
      </View>
      <View style={{ height: 50 }} />
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#FDFBF0' },
  header: { 
    alignItems: 'center', 
    paddingTop: 30, 
    paddingBottom: 40,
    backgroundColor: '#6B7D71',
    borderBottomLeftRadius: 40,
    borderBottomRightRadius: 40,
    elevation: 5,
  },
  imageWrapper: {
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 10 },
    shadowOpacity: 0.3,
    shadowRadius: 15,
    elevation: 15,
    marginBottom: 20,
  },
  coverImage: { 
    width: width * 0.5, 
    height: 300, 
    borderRadius: 20,
    backgroundColor: '#eee'
  },
  titleText: { 
    fontSize: 24, 
    fontWeight: '900', 
    color: '#FFF', 
    textAlign: 'center',
    paddingHorizontal: 25
  },
  authorText: { 
    fontSize: 16, 
    color: '#E0E0E0', 
    marginTop: 8,
    fontWeight: '600',
    fontStyle: 'italic'
  },
  content: { 
    padding: 25,
    marginTop: 10
  },
  sectionTitle: { 
    fontSize: 20, 
    fontWeight: '800', 
    color: '#1A1A1A', 
    marginBottom: 15,
    borderLeftWidth: 4,
    borderLeftColor: '#6B7D71',
    paddingLeft: 10
  },
  descriptionText: { 
    fontSize: 16, 
    color: '#444', 
    lineHeight: 28, 
    textAlign: 'justify',
    letterSpacing: 0.5
  },
}); 