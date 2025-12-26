import { View, Text, StyleSheet, Image, ScrollView, TouchableOpacity, Dimensions, Linking } from 'react-native';
import { IconSymbol } from '@/components/ui/icon-symbol';
import { Stack } from 'expo-router';
import { FontAwesome } from '@expo/vector-icons';

const { width } = Dimensions.get('window');

export default function AboutScreen() {
  const openLink = (url: string) => {
    Linking.openURL(url).catch((err) => console.error("Error load link", err));
  };

  return (
    <ScrollView style={styles.container} showsVerticalScrollIndicator={false}>
      <Stack.Screen options={{ headerShown: false }} />

      {/* 1. HEADER DENGAN TEMA ESTETIK NOVEL */}
      <View style={styles.headerCurve}>
        <Text style={styles.headerTitle}>Author Profile</Text>
      </View>

      {/* 2. FLOATING CARD - PROFIL PENULIS */}
      <View style={styles.mainCard}>
        <View style={styles.profileRow}>
          <Image 
             source={require('@/assets/images/utiii.png')} 
             style={styles.bigAvatar}
          />
          <View style={styles.nameLabel}>
            <Text style={styles.nameText}>Putri Andriyani</Text>
            <View style={styles.badge}>
               <Text style={styles.badgeText}>VERIFIED AUTHOR</Text>
            </View>
          </View>
        </View>

        {/* 3. STATISTIK PENULIS (Karya & Pembaca) */}
        <View style={styles.statsRow}>
          <View style={styles.statItem}>
            <Text style={styles.statValue}>24</Text>
            <Text style={styles.statLabel}>Works</Text>
          </View>
          <View style={styles.statDivider} />
          <View style={styles.statItem}>
            <Text style={styles.statValue}>12.5K</Text>
            <Text style={styles.statLabel}>Followers</Text>
          </View>
          <View style={styles.statDivider} />
          <View style={styles.statItem}>
            <Text style={styles.statValue}>4.9</Text>
            <Text style={styles.statLabel}>Avg Rating</Text>
          </View>
        </View>
      </View>

      {/* 4. BIOGRAFI PENULIS */}
      <View style={styles.body}>
        <Text style={styles.sectionTitle}>About the Author</Text>
        <Text style={styles.bioText}>
          Putri Andriyani adalah seorang penulis fiksi dan pengembang platform literasi digital yang berfokus pada 
          pengembangan narasi modern. Melalui Readify, ia bercita-cita membangun jembatan antara teknologi dan 
          dunia literasi untuk menciptakan pengalaman membaca yang lebih imersif.
        </Text>

        <Text style={[styles.sectionTitle, { marginTop: 30 }]}>Connect with Me</Text>
        
        {/* Tombol Media Sosial & Website */}
        <View style={styles.socialGrid}>
          {/* Instagram */}
          <TouchableOpacity style={styles.socialBox} onPress={() => openLink('https://www.instagram.com/puttridynn_')}>
            <FontAwesome name="instagram" size={26} color="#E1306C" />
            <Text style={styles.socialText}>Instagram</Text>
          </TouchableOpacity>
          
          {/* Website / Portfolio */}
          <TouchableOpacity style={styles.socialBox} onPress={() => openLink('https://www.linkedin.com/in/putri-andriyani-743490382/')}>
            <FontAwesome name="globe" size={26} color="#6B7D71" />
            <Text style={styles.socialText}>Website</Text>
          </TouchableOpacity>

          {/* Github */}
          <TouchableOpacity style={styles.socialBox} onPress={() => openLink('https://github.com/putri09andriyani-alt')}>
            <FontAwesome name="github" size={26} color="#333" />
            <Text style={styles.socialText}>Github</Text>
          </TouchableOpacity>
        </View>

        {/* Tombol Kolaborasi / WhatsApp */}
        <TouchableOpacity 
          style={styles.buttonAction}
          onPress={() => openLink('https://wa.me/+6285814344484')} 
        >
          <FontAwesome name="paper-plane" size={18} color="#FFF" style={{ marginRight: 10 }} />
          <Text style={styles.buttonText}>Collaboration Inquiries</Text>
        </TouchableOpacity>

        <Text style={styles.footerInfo}>Readify Author Page • v1.0.0</Text>
      </View>
      
      <View style={{ height: 50 }} />
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#FDFBF0' },
  headerCurve: {
    backgroundColor: '#6B7D71',
    height: 200,
    borderBottomLeftRadius: 50,
    borderBottomRightRadius: 50,
    alignItems: 'center',
    paddingTop: 60,
  },
  headerTitle: { color: '#FFF', fontSize: 18, fontWeight: '800', letterSpacing: 2, textTransform: 'uppercase' },
  mainCard: {
    backgroundColor: '#FFF',
    marginHorizontal: 25,
    marginTop: -80,
    borderRadius: 30,
    padding: 25,
    elevation: 10,
    shadowColor: '#000',
    shadowOpacity: 0.1,
    shadowRadius: 15,
  },
  profileRow: { flexDirection: 'row', alignItems: 'center', marginBottom: 25 },
  bigAvatar: { width: 90, height: 90, borderRadius: 45, backgroundColor: '#F0F0F0', borderWidth: 3, borderColor: '#FDFBF0' },
  nameLabel: { marginLeft: 15, flex: 1 },
  nameText: { fontSize: 24, fontWeight: '900', color: '#1A1A1A' },
  badge: { backgroundColor: '#6B7D7120', paddingHorizontal: 10, paddingVertical: 5, borderRadius: 8, marginTop: 6, alignSelf: 'flex-start' },
  badgeText: { color: '#6B7D71', fontSize: 10, fontWeight: '900' },
  
  statsRow: { flexDirection: 'row', borderTopWidth: 1, borderTopColor: '#F5F5F5', paddingTop: 20 },
  statItem: { flex: 1, alignItems: 'center' },
  statValue: { fontSize: 20, fontWeight: '900', color: '#1A1A1A' },
  statLabel: { fontSize: 12, color: '#999', marginTop: 2, fontWeight: '600' },
  statDivider: { width: 1, height: '70%', backgroundColor: '#EEE', alignSelf: 'center' },

  body: { paddingHorizontal: 30, marginTop: 35 },
  sectionTitle: { fontSize: 19, fontWeight: '800', color: '#1A1A1A', letterSpacing: -0.5 },
  bioText: { fontSize: 15, color: '#555', lineHeight: 26, marginTop: 10, fontWeight: '400', textAlign: 'justify' },
  
  socialGrid: { flexDirection: 'row', gap: 12, marginTop: 20 },
  socialBox: { 
    flex: 1, 
    backgroundColor: '#FFF', 
    paddingVertical: 15, 
    borderRadius: 22, 
    alignItems: 'center',
    borderWidth: 1,
    borderColor: '#6B7D7115',
    elevation: 2,
    shadowColor: '#000',
    shadowOpacity: 0.05,
    shadowRadius: 5,
  },
  socialText: { fontSize: 11, fontWeight: '800', color: '#444', marginTop: 8 },

  buttonAction: {
    backgroundColor: '#6B7D71',
    marginTop: 35,
    paddingVertical: 18,
    borderRadius: 25,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    elevation: 5,
  },
  buttonText: { color: '#FFF', fontWeight: '800', fontSize: 16 },
  footerInfo: { textAlign: 'center', marginTop: 40, color: '#BBB', fontSize: 11, fontWeight: '700', letterSpacing: 1 }
});