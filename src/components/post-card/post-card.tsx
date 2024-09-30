import {
  Image,
  Pressable,
  StyleSheet,
  Text,
  TextInput,
  TouchableOpacity,
  View,
} from 'react-native';
import React from 'react';
import Avatar from '../../assets/svg/avatar';
import Star2 from '../../assets/svg/star2';
import Like from '../../assets/svg/like';
import LinkForward from '../../assets/svg/link-forward';
import Send from '../../assets/svg/send';
import UpVote from '../../assets/svg/up-vote';
import Reply from '../../assets/svg/reply';

const PostCard = () => {
  const data = [
    {id: 1, title: 'LHR - DEL'},
    {id: 2, title: 'Air India'},
    {id: 3, title: 'Business Class'},
    {id: 4, title: 'July 2023'},
  ];
  const FilgtDetails = () => {
    return (
      <View style={styles.detailsWrapper}>
        {data.map(item => {
          return (
            <View key={item.id} style={styles.detailsCard}>
              <Text style={styles.detailsText}>{item.title}</Text>
            </View>
          );
        })}
      </View>
    );
  };
  return (
    <View style={styles.root}>
      <View style={styles.postHeader}>
        <Avatar width={40} height={40} />
        <View style={styles.postInfo}>
          <Text style={styles.userName}>Dianne Russell</Text>
          <Text style={styles.time}>1 day ago</Text>
        </View>
        {[1, 2, 3, 4, 5].map(star => (
          <Star2
            key={star}
            activeColor={'#FFDC24'}
            storkeColor={'#FFDC24'}
            style={styles.starBtn}
            width={20}
            height={20}
          />
        ))}
        <Text style={styles.rating}>5.0</Text>
      </View>
      <FilgtDetails />
      <View style={styles.post}>
        <Text style={styles.postText}>
          {
            'Stay tuned for a smoother, more convenient experience right at your fingertips, a smoother, more convenient a smoother, more convenient other, more convenient experience right at your'
          }
        </Text>
        <Text style={styles.seeMore}>{'See More'}</Text>
      </View>
      <View style={styles.imageContainer}>
        <Image
          source={require('../../assets/images/postimg.png')}
          style={styles.imgStyle}
        />
        <View style={[styles.rowStyle, {marginTop: 10}]}>
          <Text style={styles.likeText}>30 Like</Text>

          <View style={styles.dot} />
          <Text style={styles.likeText}>20 Comment</Text>
        </View>
      </View>
      <View style={styles.rowStyle}>
        <View style={[styles.rowStyle, {flex: 1}]}>
          <TouchableOpacity style={[styles.rowStyle]}>
            <Like />
            <Text style={[styles.likeText, {paddingLeft: 10}]}>Like</Text>
          </TouchableOpacity>
        </View>
        <View style={styles.rowStyle}>
          <TouchableOpacity style={[styles.rowStyle]}>
            <LinkForward />
            <Text style={[styles.likeText, {paddingLeft: 10}]}>Share</Text>
          </TouchableOpacity>
        </View>
      </View>
      <View style={styles.commentContainer}>
        <View style={styles.postHeader}>
          <Avatar width={30} height={30} />
          <View style={styles.postInfo}>
            <Text style={styles.commentUserDetail}>Darron Levesque</Text>
            <Text style={styles.commentTime}>3 min ago</Text>
          </View>
          <View style={styles.upVotes}>
            <Text style={styles.upVotesText}>5 Upvotes</Text>
          </View>
        </View>
        <Text style={styles.commentText}>
          {
            'Amet minim mollit non deserunt ullamco est sit aliqua dolor do amet sint. Velit officia consequat duis'
          }
        </Text>
        <View style={styles.rowStyle}>
          <View style={[styles.rowStyle, {marginRight: 20}]}>
            <TouchableOpacity>
              <UpVote width={22} height={22} />
            </TouchableOpacity>
            <Text style={[styles.likeText, {paddingLeft: 10}]}>Upvote</Text>
          </View>
          <View style={styles.rowStyle}>
            <TouchableOpacity>
              <Reply width={20} height={20} />
            </TouchableOpacity>
            <Text style={[styles.likeText, {paddingLeft: 10}]}>Reply</Text>
          </View>
        </View>
      </View>
      <Text style={styles.seeMore}>{'See More Comments'}</Text>
      <View style={[styles.rowStyle, {paddingVertical: 10}]}>
        <Avatar width={50} height={50} />
        <View style={styles.replyContainer}>
          <TextInput
            placeholder="Write Your Comment"
            style={styles.inputStyle}
            placeholderTextColor={'#646464'}
          />
          <Pressable style={{padding: 5}} android_ripple={{color: '#232323'}}>
            <Send />
          </Pressable>
        </View>
      </View>
    </View>
  );
};

export default PostCard;

const styles = StyleSheet.create({
  root: {
    borderRadius: 16,
    padding: 15,
    backgroundColor: '#fff',
    shadowColor: '#000',
    shadowOffset: {
      width: 0,
      height: 2,
    },
    shadowOpacity: 0.25,
    shadowRadius: 3.84,
    elevation: 5,
    marginTop: 20,
  },
  postHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 10,
  },
  starBtn: {
    // paddingRight:5
    // marginTop: 6,
  },
  postInfo: {
    flex: 1,
    marginLeft: 10,
    justifyContent: 'center',
    alignSelf: 'flex-start',
  },
  rating: {
    marginLeft: 5,
    color: '#646464',
    fontSize: 14,
    fontFamily: 'PlusJakartaSans-SemiBold',
  },
  time: {
    color: '#646464',
    fontSize: 11,
    fontFamily: 'PlusJakartaSans-Regular',
  },
  userName: {
    color: '#555555',
    fontSize: 13,
    fontFamily: 'PlusJakartaSans-ExtraBold',
  },
  detailsCard: {
    borderRadius: 8.68,
    paddingHorizontal: 10,
    paddingVertical: 5,
    alignItems: 'center',
    // flexDirection:"row",
    // justifyContent:"space-between",
    backgroundColor: '#F2F4F8',
  },
  detailsText: {
    color: '#34303E',
    fontSize: 11,
    fontFamily: 'PlusJakartaSans-SemiBold',
    textAlign: 'center',
  },
  detailsWrapper: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  post: {
    paddingVertical: 10,
  },
  postText: {
    color: '#404040',
    fontSize: 13,
    fontFamily: 'PlusJakartaSans-Medium',
  },
  seeMore: {
    color: '#646464',
    fontSize: 13,
    fontFamily: 'PlusJakartaSans-ExtraBold',
    marginTop: 10,
  },
  imageContainer: {
    width: '100%',
    alignSelf: 'center',
    marginBottom: 10,
  },
  imgStyle: {
    width: '100%',
    height: undefined,
    aspectRatio: 1,
  },
  likeText: {
    color: '#232323',
    fontSize: 13,
    fontFamily: 'PlusJakartaSans-Regular',
  },
  rowStyle: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  dot: {
    backgroundColor: '#9E9E9E',
    width: 4,
    height: 4,
    borderRadius: 2,
    marginHorizontal: 10,
  },
  replyContainer: {
    backgroundColor: '#F2F4F8',
    borderRadius: 17,
    flexDirection: 'row',
    alignItems: 'center',
    marginLeft: 10,
    flex: 1,
    paddingHorizontal: 10,
  },
  inputStyle: {
    fontSize: 12,
    color: '#232323',
    fontFamily: 'PlusJakartaSans-Medium',
    flex: 1,
    // marginRight:5
    // marginHorizontal: 10,
  },
  commentContainer: {
    padding: 10,
    backgroundColor: '#F2F4F8',
    borderRadius: 13,
    marginTop: 10,
  },
  commentUserDetail: {
    color: '#232323',
    fontSize: 12,
    fontFamily: 'PlusJakartaSans-Bold',
  },
  commentTime: {
    color: '#232323',
    fontSize: 11,
    fontFamily: 'Manrope-Regular',
  },
  upVotes: {
    justifyContent: 'center',
    alignSelf: 'flex-start',
  },
  upVotesText: {
    color: '#232323',
    fontSize: 12,
    fontFamily: 'PlusJakartaSans-SemiBold',
    textAlignVertical: 'top',
  },
  commentText: {
    color: '#232323',
    fontSize: 13,
    fontFamily: 'PlusJakartaSans-Regular',
    marginBottom: 10,
  },
});
