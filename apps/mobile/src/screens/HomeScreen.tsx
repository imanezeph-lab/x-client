import React, { useState, useCallback, useEffect } from 'react';
import { View, Text, TextInput, TouchableOpacity, FlatList, StyleSheet, Alert, ActivityIndicator } from 'react-native';
import { useFeatures } from '../context/FeatureContext';
import { fetchHomeTimeline } from '../lib/twitterClient';

interface Tweet {
  id: string;
  author: string;
  handle: string;
  content: string;
  timestamp: string;
  likes: number;
  retweets: number;
  avatarColor: string;
}

interface HomeScreenProps {
  authToken: string | null;
  ct0: string | null;
}

const AVATAR_COLORS = ['#1d9bf0', '#f4212e', '#00ba7c', '#ff9021', '#794bc4', '#ff6b9d'];

const FALLBACK_TWEETS: Tweet[] = [
  { id: '1', author: 'Elon Musk', handle: '@elonmusk', content: 'The future of AI is incredibly exciting.', timestamp: '2h', likes: 45200, retweets: 8200, avatarColor: '#1d9bf0' },
  { id: '2', author: 'TechCrunch', handle: '@TechCrunch', content: 'OpenAI announces GPT-5 with breakthrough reasoning capabilities.', timestamp: '4h', likes: 12800, retweets: 3200, avatarColor: '#f4212e' },
  { id: '3', author: 'NASA', handle: '@NASA', content: 'JWST captured the most detailed image yet of the Orion Nebula.', timestamp: '6h', likes: 34100, retweets: 9800, avatarColor: '#00ba7c' },
  { id: '4', author: 'GitHub', handle: '@github', content: 'Copilot now writes 46% of all code on GitHub.', timestamp: '8h', likes: 8900, retweets: 2100, avatarColor: '#794bc4' },
  { id: '5', author: 'Vercel', handle: '@vercel', content: 'Next.js 16 is here! Ship faster than ever.', timestamp: '12h', likes: 5600, retweets: 1400, avatarColor: '#ff9021' },
];

export default function HomeScreen({ authToken, ct0 }: HomeScreenProps) {
  const [tweetText, setTweetText] = useState('');
  const [showUndo, setShowUndo] = useState(false);
  const [feed, setFeed] = useState<Tweet[]>(FALLBACK_TWEETS);
  const [loading, setLoading] = useState(false);
  const [connected, setConnected] = useState(false);
  const { isEnabled } = useFeatures();

  useEffect(() => {
    if (authToken && ct0) {
      setConnected(true);
      fetchLiveTweets(authToken, ct0);
    }
  }, [authToken, ct0]);

  const fetchLiveTweets = async (token: string, csrf: string) => {
    setLoading(true);
    try {
      const data = await fetchHomeTimeline(token, csrf);
      const parsed = parseTweetsFromResponse(data);
      if (parsed.length > 0) setFeed(parsed);
    } catch (err) {
      console.warn('Using fallback tweets:', err);
    }
    setLoading(false);
  };

  const parseTweetsFromResponse = (data: any): Tweet[] => {
    const tweets: Tweet[] = [];
    try {
      const entries = data?.data?.home?.home_timeline_urt?.instructions?.[0]?.entries || [];
      for (const entry of entries) {
        if (entry.entryId?.startsWith('tweet-')) {
          const result = entry.content?.itemContent?.tweet_result?.result;
          if (result) {
            const legacy = result.legacy || {};
            const core = result.core?.user_results?.result?.legacy || {};
            tweets.push({
              id: result.restId || result.id || String(Math.random()),
              author: core.name || 'User',
              handle: `@${core.screen_name || 'user'}`,
              content: legacy.full_text || legacy.text || '',
              timestamp: 'now',
              likes: legacy.favorite_count || 0,
              retweets: legacy.retweet_count || 0,
              avatarColor: AVATAR_COLORS[Math.floor(Math.random() * AVATAR_COLORS.length)],
            });
          }
        }
      }
    } catch {}
    return tweets;
  };

  const handlePost = useCallback(() => {
    if (!tweetText.trim()) return;
    const doPost = () => {
      if (isEnabled('undo-tweet')) {
        setShowUndo(true);
        setTimeout(() => { setShowUndo(false); setTweetText(''); }, 5000);
      } else {
        setTweetText('');
      }
    };
    if (isEnabled('confirm-tweet')) {
      Alert.alert('Confirm', 'Post this tweet?', [
        { text: 'Cancel', style: 'cancel' },
        { text: 'Post', onPress: doPost },
      ]);
    } else {
      doPost();
    }
  }, [tweetText, isEnabled]);

  const handleLike = useCallback(() => {
    if (isEnabled('confirm-like')) {
      Alert.alert('Confirm', 'Like this tweet?', [
        { text: 'Cancel', style: 'cancel' },
        { text: 'Like', onPress: () => {} },
      ]);
    }
  }, [isEnabled]);

  const renderTweet = ({ item }: { item: Tweet }) => (
    <View style={styles.tweet}>
      <View style={[styles.tweetAvatar, { backgroundColor: item.avatarColor }]}>
        <Text style={styles.avatarText}>{item.author.charAt(0)}</Text>
      </View>
      <View style={styles.tweetContent}>
        <View style={styles.tweetHeader}>
          <Text style={styles.tweetAuthor}>{item.author}</Text>
          <Text style={styles.tweetHandle}>{item.handle} · {item.timestamp}</Text>
          {isEnabled('padlock') && <Text style={styles.lockIcon}>🔒</Text>}
        </View>
        <Text style={styles.tweetText}>{item.content}</Text>
        <View style={styles.tweetActions}>
          <TouchableOpacity style={styles.actionBtn}>
            <Text style={styles.actionIcon}>💬</Text>
          </TouchableOpacity>
          <TouchableOpacity style={styles.actionBtn}>
            <Text style={styles.actionIcon}>🔄</Text>
            <Text style={styles.actionCount}>{item.retweets}</Text>
          </TouchableOpacity>
          <TouchableOpacity style={styles.actionBtn} onPress={handleLike}>
            <Text style={styles.actionIcon}>❤️</Text>
            <Text style={styles.actionCount}>{item.likes}</Text>
          </TouchableOpacity>
          <TouchableOpacity style={styles.actionBtn}>
            <Text style={styles.actionIcon}>📊</Text>
          </TouchableOpacity>
        </View>
      </View>
    </View>
  );

  return (
    <View style={styles.container}>
      <View style={styles.header}>
        <Text style={styles.headerTitle}>Home</Text>
        {loading && <ActivityIndicator size="small" color="#1d9bf0" />}
        {connected && !loading && <View style={styles.connectedDot} />}
      </View>

      {!isEnabled('hide-spaces-bar') && (
        <View style={styles.spacesBar}>
          {['Spaces', 'Live', 'Music', 'News'].map(label => (
            <TouchableOpacity key={label} style={styles.spaceTag}>
              <Text style={styles.spaceTagText}>{label}</Text>
            </TouchableOpacity>
          ))}
        </View>
      )}

      <View style={styles.composer}>
        <View style={styles.composerRow}>
          <View style={[styles.composerAvatar, { backgroundColor: '#1d9bf0' }]}>
            <Text style={styles.avatarText}>U</Text>
          </View>
          <TextInput
            style={styles.composerInput}
            placeholder="What is happening?!"
            placeholderTextColor="#555"
            value={tweetText}
            onChangeText={setTweetText}
            multiline
          />
        </View>
        {isEnabled('twitter-circle') && (
          <TouchableOpacity style={styles.circleBtn}>
            <Text style={styles.circleBtnText}>Everyone</Text>
          </TouchableOpacity>
        )}
        <View style={styles.composerActions}>
          <View style={styles.composerIcons}>
            <Text style={styles.composerIcon}>📷</Text>
            <Text style={styles.composerIcon}>🎥</Text>
            <Text style={styles.composerIcon}>📊</Text>
            <Text style={styles.composerIcon}>😊</Text>
          </View>
          <TouchableOpacity style={styles.postBtn} onPress={handlePost}>
            <Text style={styles.postBtnText}>Post</Text>
          </TouchableOpacity>
        </View>
      </View>

      <FlatList
        data={feed}
        keyExtractor={item => item.id}
        renderItem={renderTweet}
        contentContainerStyle={styles.feed}
      />

      {showUndo && (
        <View style={styles.undoBar}>
          <Text style={styles.undoText}>Tweet sent</Text>
          <TouchableOpacity onPress={() => setShowUndo(false)}>
            <Text style={styles.undoBtn}>Undo</Text>
          </TouchableOpacity>
        </View>
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#000' },
  header: { flexDirection: 'row', alignItems: 'center', gap: 8, paddingHorizontal: 16, paddingVertical: 12, borderBottomWidth: 0.5, borderBottomColor: '#333' },
  headerTitle: { fontSize: 20, fontWeight: 'bold', color: '#fff', flex: 1 },
  connectedDot: { width: 8, height: 8, borderRadius: 4, backgroundColor: '#00ba7c' },
  spacesBar: { flexDirection: 'row', paddingHorizontal: 16, paddingVertical: 10, borderBottomWidth: 0.5, borderBottomColor: '#333', gap: 8 },
  spaceTag: { paddingHorizontal: 12, paddingVertical: 6, borderRadius: 20, backgroundColor: '#111' },
  spaceTagText: { color: '#888', fontSize: 13 },
  composer: { paddingHorizontal: 16, paddingVertical: 12, borderBottomWidth: 0.5, borderBottomColor: '#333' },
  composerRow: { flexDirection: 'row', gap: 12 },
  composerAvatar: { width: 40, height: 40, borderRadius: 20, alignItems: 'center', justifyContent: 'center' },
  avatarText: { color: '#fff', fontWeight: 'bold', fontSize: 16 },
  composerInput: { flex: 1, color: '#fff', fontSize: 16, maxHeight: 80 },
  circleBtn: { marginTop: 8, alignSelf: 'flex-start' },
  circleBtnText: { color: '#00ba7c', fontSize: 13, fontWeight: '600', borderWidth: 1, borderColor: '#00ba7c', borderRadius: 20, paddingHorizontal: 12, paddingVertical: 4, overflow: 'hidden' },
  composerActions: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', marginTop: 12, paddingTop: 12, borderTopWidth: 0.5, borderTopColor: '#333' },
  composerIcons: { flexDirection: 'row', gap: 8 },
  composerIcon: { fontSize: 18 },
  postBtn: { backgroundColor: '#1d9bf0', paddingHorizontal: 20, paddingVertical: 8, borderRadius: 20 },
  postBtnText: { color: '#fff', fontWeight: 'bold', fontSize: 14 },
  feed: { paddingBottom: 40 },
  tweet: { flexDirection: 'row', paddingHorizontal: 16, paddingVertical: 12, borderBottomWidth: 0.5, borderBottomColor: '#222', gap: 12 },
  tweetAvatar: { width: 40, height: 40, borderRadius: 20, alignItems: 'center', justifyContent: 'center' },
  tweetContent: { flex: 1 },
  tweetHeader: { flexDirection: 'row', gap: 6, alignItems: 'center' },
  tweetAuthor: { color: '#fff', fontWeight: 'bold', fontSize: 14 },
  tweetHandle: { color: '#666', fontSize: 13 },
  lockIcon: { fontSize: 10 },
  tweetText: { color: '#e7e9ea', fontSize: 15, marginTop: 4, lineHeight: 20 },
  tweetActions: { flexDirection: 'row', marginTop: 12, justifyContent: 'space-between', maxWidth: 280 },
  actionBtn: { flexDirection: 'row', alignItems: 'center', gap: 4 },
  actionIcon: { fontSize: 14 },
  actionCount: { color: '#666', fontSize: 12 },
  undoBar: { position: 'absolute', bottom: 20, left: 20, right: 20, backgroundColor: '#222', borderRadius: 12, padding: 16, flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center' },
  undoText: { color: '#fff', fontSize: 14 },
  undoBtn: { color: '#1d9bf0', fontWeight: 'bold', fontSize: 14 },
});
