import {
  ScrollView,
  StyleSheet,
  Text,
  TextInput,
  TouchableOpacity,
  View,
} from 'react-native';
import React, {useState} from 'react';
import Header from '../../components/header/header';
import UserSwitch from '../../assets/svg/user-switch';
import UserQuestion from '../../assets/svg/user-question';
import Search from '../../assets/svg/search';
import FastImage from 'react-native-fast-image';
import SearchModal from '../../components/serach-modal/search-modal';
import AskQuestionModal from '../../components/ask-question-modal/ask-question-modal';
import ShareModal from '../../components/share-modal/share-modal';

const Home = () => {
  const [showSearch, setShowSearch] = useState(false);
  const [showAskQuestion, setShowAskQuestion] = useState(false);
  const [showShare,setSetShowShare] =useState(false);
  const onCloseSearch = () => setShowSearch(false);
  const onShowSearch = () => setShowSearch(true);
  const backdrop = () => setShowSearch(false);

  const showAskModal = () => setShowAskQuestion(true);
  const hideAskModal = () => setShowAskQuestion(false);

  const showShareModal = () => setSetShowShare(true);
  const hideShareModal = () => setSetShowShare(false);

  return (
    <View style={styles.root}>
      <Header />
      <ScrollView
        style={styles.root}
        contentContainerStyle={styles.main}
        keyboardShouldPersistTaps="handled"
        keyboardDismissMode="interactive">
        <View style={styles.dataContainer}>
          <View style={styles.actionBtnConatiner}>
            <TouchableOpacity onPress={showShareModal} style={styles.shareAskBtn}>
              <Text style={styles.textShare}>Share Your Experience</Text>
              <UserSwitch width={20.76} height={20.76} />
            </TouchableOpacity>
            <TouchableOpacity onPress={showAskModal} style={styles.shareAskBtn}>
              <Text style={styles.textShare}>Ask A Question</Text>
              <UserQuestion width={20} height={20} />
            </TouchableOpacity>
          </View>
          <TouchableOpacity onPress={onShowSearch} style={styles.searchWrapper}>
            <Text style={styles.serachany}>{'Search anything...'}</Text>
            <View style={styles.iconWrapper}>
              <Search />
            </View>
          </TouchableOpacity>
          <View style={styles.banner}>
            <FastImage
              defaultSource={require('../../assets/images/qatar.png')}
              source={require('../../assets/images/qatar.png')}
              resizeMode={FastImage.resizeMode.cover}
              style={{
                width: '100%',
                height: '100%',
                borderRadius: 12,
              }}
              role="banner"
            />
          </View>
          {/* {[1, 2, 3, 4].map(item => {
            return (
              <View
                style={{
                  height: 236,
                  width: '100%',
                  backgroundColor: '#ffffff',
                  alignItems: 'center',
                  justifyContent: 'center',
                  marginVertical: 20,
                  borderRadius: 16,
                }}>
                <Text
                  style={{
                    color: '#232323',
                    fontFamily: 'PlusJakartaSans-ExtraBold',
                    fontSize: 25,
                  }}>
                  {'ADS'}
                </Text>
              </View>
            );
          })} */}
        </View>
        <View style={styles.footerWrapper}>
          <View style={styles.first}>
            <Text style={styles.fotterTitle}>
              {'Business & First Class Reviews'}
            </Text>
          </View>

          <View style={styles.second}>
            <Text style={styles.secondText}>{'About'}</Text>
            <Text style={styles.secondText}>{"FAQ's"}</Text>
            <Text style={styles.secondText}>{'Terms Of Service'}</Text>
          </View>
          <View style={styles.second}>
            <Text style={styles.secondText}>{'Privacy Policy'}</Text>
            <Text style={styles.secondText}>{'Cookie Policy'}</Text>
            <Text style={styles.secondText}>{'Contact'}</Text>
          </View>
          <View style={styles.last}>
            <Text style={styles.secondText}>
              {'© 2024 Business & First Class Reviews'}
            </Text>
          </View>
        </View>
      </ScrollView>
      {showSearch && (
        <SearchModal
          isVisible={showSearch}
          onBackDropPress={() => setShowSearch(false)}
          onClose={onCloseSearch}
          onCancelButton={onCloseSearch}
        />
      )}
      {showAskQuestion && (
        <AskQuestionModal
          isVisible={showAskQuestion}
          onClose={hideAskModal}
          onBackDropPress={hideAskModal}
        />
      )}
      {showShare && (
        <ShareModal
          isVisible={showShare}
          onClose={hideShareModal}
          onBackDropPress={hideShareModal}
        />
      )}
    </View>
  );
};

export default Home;

const styles = StyleSheet.create({
  root: {
    flex: 1,
  },
  main: {
    flexGrow: 1,
  },
  dataContainer: {
    marginVertical: 50,
    marginHorizontal: 20,
    flexGrow: 1,
  },
  actionBtnConatiner: {
    flexDirection: 'row',
    marginBottom: 20,
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  shareAskBtn: {
    backgroundColor: '#232323',
    borderRadius: 12,
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 10,
    paddingVertical: 10,
  },
  textShare: {
    color: '#FFFFFF',
    fontSize: 13,
    fontFamily: 'PlusJakartaSans-Bold',
    includeFontPadding: false,
    textAlign: 'left',
    marginRight: 5,
  },
  searchWrapper: {
    height: 56,
    borderWidth: 1,
    borderColor: '#E8E8EA',
    borderRadius: 18,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    backgroundColor: '#ffffff',
    width: '100%',
    paddingRight: 5,
  },
  serachany: {
    color: '#232323',
    fontSize: 14,
    fontFamily: 'PlusJakartaSans-Regular',
    includeFontPadding: false,
    flex: 1,
    paddingLeft: 20,
  },
  iconWrapper: {
    backgroundColor: '#232323',
    borderRadius: 16,
    alignItems: 'center',
    justifyContent: 'center',
    padding: 15,
  },
  banner: {
    width: '100%',
    height: 128.94,
    backgroundColor: '#f0f0f0',
    borderRadius: 12,
    overflow: 'hidden',
    marginTop: 20,
  },
  footerWrapper: {
    backgroundColor: '#232323',
    justifyContent: 'flex-end',
    paddingVertical: 10,
    alignItems: 'center',
  },
  fotterTitle: {
    color: '#ffff',
    fontSize: 20,
    fontFamily: 'PlusJakartaSans-Bold',
  },
  first: {
    paddingTop: 20,
    paddingBottom: 10,
  },
  second: {
    flexDirection: 'row',
    alignItems: 'center',
    columnGap: 20,
    paddingVertical: 10,
  },
  secondText: {
    color: '#ffff',
    fontSize: 14,
    fontFamily: 'PlusJakartaSans-Regular',
    textAlign: 'center',
  },
  last: {
    borderTopWidth: 1,
    borderTopColor: '#505050',
    width: '100%',
    paddingTop: 10,
    marginTop: 20,
  },
});
