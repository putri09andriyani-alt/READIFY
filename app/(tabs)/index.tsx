import { StyleSheet, ScrollView, View, Text, Image, TouchableOpacity, FlatList, Dimensions, Alert, Modal } from 'react-native';
import { useRouter } from 'expo-router'; 
import { NOVEL_DATA } from '@/constants/Data';
import { IconSymbol } from '@/components/ui/icon-symbol';
import { useState } from 'react';

const { width } = Dimensions.get('window');
const COLUMN_COUNT = 3;
const GRID_PADDING = 20;
const ITEM_WIDTH = (width - (GRID_PADDING * 2) - 30) / COLUMN_COUNT;

export default function HomeScreen() {
  const [selectedCategory, setSelectedCategory] = useState('All');
  const [showAudioPlayer, setShowAudioPlayer] = useState(false);
  const categories = ['All', 'Romance', 'Detectives', 'Drama', 'Action', 'Adventure', 'Fantasy'];
  const router = useRouter();

  const filteredData = selectedCategory === 'All' 
    ? NOVEL_DATA 
    : NOVEL_DATA.filter(item => item.category === selectedCategory);

  // --- 1. UPDATE FUNGSI NAVIGASI UNTUK MENGIRIM DESKRIPSI ---
  const goToReader = (book: any) => {
    router.push({
      pathname: "/reader/[id]",
      params: { 
        id: book.id,
        title: book.title,
        author: book.author,
        // Pastikan di NOVEL_DATA sudah ada property description
        description: book.description || "Deskripsi tidak tersedia untuk buku ini.",
        // Kirim cover jika dalam bentuk string URL
        cover: typeof book.cover === 'string' ? book.cover : ''
      }
    });
  };

  const goToLibrary = () => {
    router.push("/library"); 
  };

  return (
    <View style={{ flex: 1, backgroundColor: '#FDFBF0' }}>
      <ScrollView style={styles.container} showsVerticalScrollIndicator={false} bounces={false}>
        
        {/* --- HEADER SECTION --- */}
        <View style={styles.headerBackground}>
          <View style={styles.topRow}>
            <View>
              <Text style={styles.greetingText}>Readify</Text>
              <Text style={styles.subGreeting}>Membaca Novel Digital</Text>
            </View>
            <Image source={require('@/assets/images/utiii.png')} style={styles.profileImage} />
          </View>

          <View style={styles.goalSection}>
            <View style={styles.goalTextRow}>
              <Text style={styles.goalLabel}>Your Goal</Text>
              <Text style={styles.goalValue}>1/4 books</Text>
            </View>
            <View style={styles.goalBarBg}><View style={[styles.goalBarFill, { width: '25%' }]} /></View>
          </View>

          {/* --- CONTINUE READING --- */}
          <Text style={styles.sectionTitleWhite}>Continue Reading</Text>
          <View style={styles.continueCard}>
            <Image source={require('@/assets/images/ternyata.png')} style={styles.continueCover} />
            <View style={styles.continueInfo}>
              <Text style={styles.continueBookTitle}>TERNYATA MENJADI DEWASA ITU</Text>
              <Text style={styles.continueBookAuthor}>SALLY ROONEY</Text>
              <View style={styles.miniProgressBar}><View style={[styles.miniProgressFill, {width: '60%'}]} /></View>
              
              <View style={styles.continueActions}>
                <TouchableOpacity 
                  activeOpacity={0.7}
                  style={[styles.actionBtn, { backgroundColor: '#F2C94C' }]} 
                  // Mencari data manual untuk buku '1' agar deskripsinya terikut
                  onPress={() => {
                    const book1 = NOVEL_DATA.find(b => b.id === '1');
                    goToReader(book1 || { id: '1', title: 'Ternyata Menjadi Dewasa' });
                  }}
                >
                  <IconSymbol name="book.fill" size={14} color="#000" />
                  <Text style={[styles.actionBtnText, { color: '#000' }]}>Read</Text>
                </TouchableOpacity>

                <TouchableOpacity 
                  style={styles.actionBtn} 
                  onPress={() => setShowAudioPlayer(true)}
                >
                  <IconSymbol name="headphones" size={14} color="#D4A017" />
                  <Text style={styles.actionBtnText}>Play</Text>
                </TouchableOpacity>
              </View>
            </View>
          </View>
        </View>

        {/* --- POPULAR BOOKS --- */}
        <View style={styles.contentArea}>
          <Text style={styles.sectionTitleDark}>Popular Books</Text>
          <FlatList
            data={filteredData}
            keyExtractor={(item) => item.id}
            numColumns={COLUMN_COUNT}
            scrollEnabled={false}
            columnWrapperStyle={styles.columnWrapper}
            renderItem={({ item }) => (
              <View style={styles.gridCardContainer}>
                <TouchableOpacity 
                  style={styles.gridCard} 
                  // --- 2. KIRIM SELURUH OBJEK ITEM ---
                  onPress={() => goToReader(item)}
                >
                  <View style={styles.imageContainer}>
                    <Image source={typeof item.cover === 'string' ? { uri: item.cover } : item.cover} style={styles.gridImage} />
                    
                    <TouchableOpacity 
                      style={styles.saveBadge} 
                      onPress={goToLibrary}
                    >
                      <IconSymbol name="bookmark.fill" size={12} color="#FFF" />
                    </TouchableOpacity>
                  </View>

                  <Text style={styles.bookTitle} numberOfLines={1}>{item.title}</Text>
                  <Text style={styles.bookAuthor} numberOfLines={1}>{item.author}</Text>
                </TouchableOpacity>
              </View>
            )}
          />
        </View>
        <View style={{ height: 40 }} />
      </ScrollView>

      {/* --- MODAL PLAYER --- */}
      <Modal visible={showAudioPlayer} transparent animationType="slide">
        <View style={styles.modalOverlay}>
          <View style={styles.playerCard}>
            <TouchableOpacity style={styles.closeModal} onPress={() => setShowAudioPlayer(false)}>
              <IconSymbol name="xmark.circle.fill" size={28} color="#666" />
            </TouchableOpacity>
            <Image source={require('@/assets/images/ternyata.png')} style={styles.playerImage} />
            <Text style={styles.playerTitle}>Ternyata Hidup Dewasa</Text>
            <TouchableOpacity onPress={() => setShowAudioPlayer(false)} style={{marginTop: 20, backgroundColor: '#6B7D71', padding: 10, borderRadius: 10}}>
              <Text style={{color: '#fff'}}>Close Player</Text>
            </TouchableOpacity>
          </View>
        </View>
      </Modal>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1 },
  headerBackground: { backgroundColor: '#6B7D71', paddingTop: 60, paddingHorizontal: 20, paddingBottom: 35, borderBottomLeftRadius: 35, borderBottomRightRadius: 35 },
  topRow: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', marginBottom: 25 },
  greetingText: { color: '#fff', fontSize: 26, fontWeight: 'bold' },
  subGreeting: { color: '#E0E0E0', fontSize: 14 },
  profileImage: { width: 44, height: 44, borderRadius: 22, borderWidth: 2, borderColor: 'rgba(255,255,255,0.3)' },
  goalSection: { marginBottom: 25 },
  goalTextRow: { flexDirection: 'row', justifyContent: 'space-between', marginBottom: 8 },
  goalLabel: { color: '#fff', fontWeight: '600' },
  goalValue: { color: '#fff', fontSize: 12 },
  goalBarBg: { height: 6, backgroundColor: 'rgba(255,255,255,0.3)', borderRadius: 3 },
  goalBarFill: { height: 6, backgroundColor: '#F2C94C', borderRadius: 3 },
  sectionTitleWhite: { color: '#fff', fontSize: 18, fontWeight: 'bold', marginBottom: 15 },
  continueCard: { flexDirection: 'row', backgroundColor: '#fff', borderRadius: 22, padding: 15, alignItems: 'center', elevation: 10 },
  continueCover: { width: 70, height: 100, borderRadius: 10 },
  continueInfo: { flex: 1, marginLeft: 15 },
  continueBookTitle: { fontSize: 14, fontWeight: '900', color: '#333' },
  continueBookAuthor: { fontSize: 11, color: '#888', marginVertical: 2 },
  miniProgressBar: { height: 6, backgroundColor: '#F0F0F0', borderRadius: 3, width: '95%', marginVertical: 8 },
  miniProgressFill: { height: 6, backgroundColor: '#F2C94C', borderRadius: 3 },
  continueActions: { flexDirection: 'row', gap: 10, marginTop: 5 },
  actionBtn: { flexDirection: 'row', alignItems: 'center', gap: 6, backgroundColor: '#FDFBF0', paddingHorizontal: 15, paddingVertical: 10, borderRadius: 12, borderWidth: 1, borderColor: '#EEE' },
  actionBtnText: { fontWeight: 'bold', color: '#444', fontSize: 12 },
  contentArea: { paddingHorizontal: GRID_PADDING, paddingTop: 25 },
  sectionTitleDark: { fontSize: 18, fontWeight: 'bold', color: '#333', marginBottom: 15 },
  columnWrapper: { justifyContent: 'space-between', marginBottom: 20 },
  gridCardContainer: { width: ITEM_WIDTH },
  gridCard: { width: '100%' },
  imageContainer: { position: 'relative' },
  gridImage: { width: '100%', height: ITEM_WIDTH * 1.4, borderRadius: 15, marginBottom: 10, backgroundColor: '#eee' },
  saveBadge: { 
    position: 'absolute', 
    top: 8, 
    right: 8, 
    backgroundColor: 'rgba(0,0,0,0.4)', 
    padding: 6, 
    borderRadius: 10 
  },
  bookTitle: { fontSize: 13, fontWeight: 'bold', color: '#333' },
  bookAuthor: { fontSize: 11, color: '#888' },
  modalOverlay: { flex: 1, backgroundColor: 'rgba(0,0,0,0.6)', justifyContent: 'center', alignItems: 'center' },
  playerCard: { width: width * 0.85, backgroundColor: '#fff', borderRadius: 35, padding: 30, alignItems: 'center' },
  closeModal: { alignSelf: 'flex-end' },
  playerImage: { width: 150, height: 210, borderRadius: 20, marginBottom: 20 },
  playerTitle: { fontSize: 19, fontWeight: 'bold', color: '#333' },
}); 