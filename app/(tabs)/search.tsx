import { StyleSheet, TextInput, View, ScrollView, TouchableOpacity, Image, Dimensions } from 'react-native';
import { ThemedText } from '@/components/themed-text';
import { ThemedView } from '@/components/themed-view';
import { IconSymbol } from '@/components/ui/icon-symbol';
import { Stack } from 'expo-router';
import { useState } from 'react';

const { width } = Dimensions.get('window');

const CATEGORIES = ['All', 'Novel', 'Detectives', 'Romance', 'Action', 'Drama', 'Adventure'];

// --- BAGIAN DATA PENULIS (Ubah foto di sini) ---
const TOP_AUTHORS = [
  { 
    id: '1', 
    name: 'Raditya Dika', 
    type: 'Comedy', 
    books: '12', 
    color: '#FFE5D9',
    image: 'https://ibb.co.com/R4Vx2wrp' 
  },
  { 
    id: '2', 
    name: 'N Tsana', 
    type: 'Romance', 
    books: '8', 
    color: '#D4E09B',
    image: 'https://asset.kompas.com/crops/O3fM0oF49vR_e81mG_U_X0K1c_s=/0x116:1080x836/750x500/data/photo/2023/02/03/63dcf277f2409.jpg' 
  },
  { 
    id: '3', 
    name: 'Tere Liye', 
    type: 'Fiction', 
    books: '45', 
    color: '#B2C2D1',
    image: 'https://i.postimg.cc/mD8Z8m7B/tere-liye.jpg' 
  },
  { 
    id: '4', 
    name: 'Asma Nadia', 
    type: 'Religi', 
    books: '20', 
    color: '#EAD3D7',
    image: 'https://asmanadia.com/wp-content/uploads/2019/12/asma-nadia.jpg' 
  },
];

const ALL_BOOKS = [
  { id: '1', title: 'Ternyata Hidup Dewasa', author: 'Sally Rooney', category: 'Novel', cover: 'https://picsum.photos/200/300?random=1' },
  { id: '2', title: 'Harry Potter', author: 'J.K. Rowling', category: 'Novel', cover: 'https://picsum.photos/200/300?random=2' },
  { id: '3', title: 'Sherlock Holmes', author: 'A. Conan Doyle', category: 'Detectives', cover: 'https://picsum.photos/200/300?random=3' },
  { id: '4', title: 'Laskar Pelangi', author: 'Andrea Hirata', category: 'Drama', cover: 'https://picsum.photos/200/300?random=4' },
  { id: '20', title: 'Incredible Adventure', author: 'Tethy Ezokanzo', category: 'Adventure', cover: 'https://marketplace.canva.com/EAGENUU6PyM/1/0/501w/canva-biru-langit-novel-book-cover-xxACqV7AsPA.jpg' },
  { id: '21', title: 'The Dragon Adventure', author: 'Novel Saku', category: 'Adventure', cover: 'https://bukukita.com/babacms/displaybuku/109170_f.jpg' },
  { id: '1b', title: 'Angkasa dan 56 Hari', cover: 'https://cdn.gramedia.com/uploads/items/9786239712716.jpg', author: 'Destashya', category: 'Romance' },
  { id: '4b', title: 'Pulang Pergi', cover: 'https://www.gramedia.com/blog/content/images/2021/03/pulang-pergi_tere_liye.jpeg', author: 'Tere Liye', category: 'Action' },
  { id: '5b', title: 'Hujan', cover: 'https://cdn.gramedia.com/uploads/items/9786020324784_Hujan-Cover-Baru-2018.jpg', author: 'Tere Liye', category: 'Sci-Fi' },
  { id: '19b', title: 'Rumah Tanpa Jendela', cover: 'https://bukukita.com/babacms/displaybuku/103244_f.jpg', author: 'Asma Nadia', category: 'Drama' },
];

export default function ExploreScreen() {
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('All');
  const [isFocused, setIsFocused] = useState(false);

  const filteredBooks = ALL_BOOKS.filter(book => {
    const matchesSearch = book.title.toLowerCase().includes(searchQuery.toLowerCase()) || 
                          book.author.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesCategory = selectedCategory === 'All' || book.category === selectedCategory;
    return matchesSearch && matchesCategory;
  });

  return (
    <ThemedView style={styles.container}>
      <Stack.Screen options={{ headerShown: false }} />

      <View style={styles.searchHeader}>
        <ThemedText style={styles.mainTitle}>Explore</ThemedText>
        
        <View style={[styles.searchBar, isFocused && styles.searchBarActive]}>
          <IconSymbol name="magnifyingglass" size={20} color={isFocused ? "#4F5D53" : "#777"} />
          <TextInput 
            placeholder="Cari judul atau penulis..." 
            style={styles.input}
            placeholderTextColor="#777"
            value={searchQuery}
            onFocus={() => setIsFocused(true)}
            onBlur={() => setIsFocused(false)}
            onChangeText={setSearchQuery}
          />
        </View>

        <ScrollView horizontal showsHorizontalScrollIndicator={false} style={styles.categoryScroll} contentContainerStyle={styles.categoryContent}>
          {CATEGORIES.map((cat) => (
            <TouchableOpacity 
              key={cat} 
              onPress={() => setSelectedCategory(cat)}
              style={[styles.categoryPill, selectedCategory === cat && styles.categoryPillActive]}
            >
              <ThemedText style={[styles.categoryText, selectedCategory === cat && styles.categoryTextActive]}>{cat}</ThemedText>
            </TouchableOpacity>
          ))}
        </ScrollView>
      </View>

      <ScrollView showsVerticalScrollIndicator={false} contentContainerStyle={{ paddingBottom: 100 }}>
        
        {searchQuery === '' && selectedCategory === 'All' && (
          <View style={styles.authorSection}>
            <View style={styles.sectionHeader}>
              <View>
                <ThemedText style={styles.sectionTitle}>Top Authors</ThemedText>
                <ThemedText style={styles.sectionSub}>Penulis paling populer minggu ini</ThemedText>
              </View>
            </View>

            <ScrollView horizontal showsHorizontalScrollIndicator={false} contentContainerStyle={styles.authorList}>
              {TOP_AUTHORS.map((author, index) => (
                <TouchableOpacity key={author.id} style={styles.premiumAuthorCard} activeOpacity={0.9}>
                  <View style={[styles.cardBg, { backgroundColor: author.color }]} />
                  <View style={styles.rankBadge}><ThemedText style={styles.rankText}>#{index + 1}</ThemedText></View>
                  <View style={styles.imageWrapper}>
                    {/* --- IMAGE DIUBAH AGAR MENGGUNAKAN DATA DARI TOP_AUTHORS --- */}
                    <Image 
                      source={{ uri: author.image }} 
                      style={styles.premiumAvatar} 
                    />
                  </View>
                  <View style={styles.authorInfo}>
                    <ThemedText style={styles.premiumName} numberOfLines={1}>{author.name}</ThemedText>
                    <View style={styles.typeTag}><ThemedText style={styles.typeText}>{author.type}</ThemedText></View>
                    <View style={styles.statsRow}>
                      <IconSymbol name="book.fill" size={12} color="#4F5D53" />
                      <ThemedText style={styles.statsText}>{author.books} Buku</ThemedText>
                    </View>
                  </View>
                </TouchableOpacity>
              ))}
            </ScrollView>
          </View>
        )}

        <View style={styles.section}>
          <ThemedText style={styles.sectionTitle}>
            {selectedCategory !== 'All' ? `${selectedCategory} Books` : 'Top Book Search'}
          </ThemedText>
          
          <View style={styles.bookGrid}>
            {filteredBooks.length > 0 ? (
              filteredBooks.map((book) => (
                <TouchableOpacity key={book.id} style={styles.bookItem} activeOpacity={0.7}>
                  <Image 
                    source={{ uri: book.cover }} 
                    style={styles.bookImage} 
                  />
                  <View style={styles.bookDetail}>
                    <ThemedText style={styles.bookTitle} numberOfLines={1}>{book.title}</ThemedText>
                    <ThemedText style={styles.bookAuthor}>{book.author}</ThemedText>
                  </View>
                </TouchableOpacity>
              ))
            ) : (
              <View style={styles.emptyContainer}>
                <ThemedText style={styles.noResult}>Tidak ada buku ditemukan...</ThemedText>
              </View>
            )}
          </View>
        </View>
      </ScrollView>
    </ThemedView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#FDFBF0' },
  searchHeader: { paddingTop: 60, paddingBottom: 10 },
  mainTitle: { fontSize: 32, fontWeight: '900', color: '#1A1A1A', marginBottom: 15, paddingHorizontal: 25 },
  searchBar: { 
    flexDirection: 'row', alignItems: 'center', backgroundColor: '#FFF', 
    borderRadius: 15, marginHorizontal: 25, paddingHorizontal: 15, height: 55,
    elevation: 4, shadowColor: '#000', shadowOpacity: 0.1, shadowRadius: 5,
    borderWidth: 1, borderColor: '#E0E0E0'
  },
  searchBarActive: { borderColor: '#6B7D71', borderWidth: 1.5 },
  input: { flex: 1, marginLeft: 10, fontSize: 16, color: '#1A1A1A' },
  categoryScroll: { marginTop: 20 },
  categoryContent: { paddingHorizontal: 25, gap: 10 },
  categoryPill: { paddingHorizontal: 20, paddingVertical: 10, borderRadius: 20, backgroundColor: '#FFF', borderWidth: 1, borderColor: '#EEE' },
  categoryPillActive: { backgroundColor: '#6B7D71', borderColor: '#6B7D71' },
  categoryText: { color: '#444', fontWeight: '700', fontSize: 14 },
  categoryTextActive: { color: '#FFF' },
  authorSection: { marginTop: 30 },
  sectionHeader: { paddingHorizontal: 25, marginBottom: 15 },
  sectionTitle: { fontSize: 22, fontWeight: '800', color: '#1A1A1A' },
  sectionSub: { fontSize: 14, color: '#4F5D53', fontWeight: '500' },
  authorList: { paddingLeft: 25, paddingRight: 10, height: 260 },
  premiumAuthorCard: {
    width: 150, height: 235, marginRight: 20, borderRadius: 25, backgroundColor: '#FFF',
    alignItems: 'center', padding: 15, elevation: 8, shadowColor: '#000', shadowOpacity: 0.1, shadowRadius: 10
  },
  cardBg: { position: 'absolute', top: -30, right: -30, width: 90, height: 90, borderRadius: 45, opacity: 0.6 },
  rankBadge: { position: 'absolute', top: 12, left: 12, backgroundColor: '#6B7D71', paddingHorizontal: 8, paddingVertical: 3, borderRadius: 8 },
  rankText: { fontSize: 10, fontWeight: '900', color: '#FFF' },
  imageWrapper: { marginTop: 15, padding: 3, backgroundColor: '#FFF', borderRadius: 45, elevation: 3 },
  premiumAvatar: { width: 75, height: 75, borderRadius: 37.5 },
  authorInfo: { marginTop: 12, alignItems: 'center' },
  premiumName: { fontSize: 14, fontWeight: '800', color: '#1A1A1A' },
  typeTag: { backgroundColor: '#6B7D7120', paddingHorizontal: 10, paddingVertical: 4, borderRadius: 8, marginTop: 6 },
  typeText: { fontSize: 10, fontWeight: '800', color: '#4F5D53', textTransform: 'uppercase' },
  statsRow: { flexDirection: 'row', alignItems: 'center', gap: 5, marginTop: 10 },
  statsText: { fontSize: 12, color: '#1A1A1A', fontWeight: '700' },
  section: { marginTop: 25, paddingHorizontal: 25 },
  bookGrid: { flexDirection: 'row', flexWrap: 'wrap', justifyContent: 'space-between' },
  bookItem: { width: '48%', backgroundColor: '#FFF', padding: 10, borderRadius: 15, marginBottom: 15, elevation: 2 },
  bookImage: { width: '100%', height: 150, borderRadius: 10 },
  bookDetail: { marginTop: 10 },
  bookTitle: { fontSize: 14, fontWeight: '800', color: '#1A1A1A' },
  bookAuthor: { fontSize: 12, color: '#4F5D53', fontWeight: '600', marginTop: 2 },
  emptyContainer: { width: '100%', alignItems: 'center', marginTop: 30 },
  noResult: { color: '#777', fontStyle: 'italic', fontWeight: '600' }
}); 