import { getBaseURL, get, post, deletes } from "./request";

const HttpManager = {
  // Lấy thông tin hình ảnh
  attachImageUrl: (url) => url ? `${getBaseURL()}/${url}` : "https://cube.elemecdn.com/e/fd/0fc7d20532fdaf769a25683617711png.png",
  // =======================> API Người dùng
  // Đăng nhập
  signIn: ({username,password}) => post(`user/login/status`, {username,password}),
  signInByemail: ({email,password})=>post(`user/email/status`, {email,password}),
  // Đăng ký
  SignUp: ({username,password,sex,phoneNum,email,birth,introduction,location}) => post(`user/add`, {username,password,sex,phoneNum,email,birth,introduction,location}),
  // Xóa người dùng
  deleteUser: (id) => get(`user/delete?id=${id}`),
  // Cập nhật thông tin người dùng
  updateUserMsg: ({id,username,sex,phoneNum,email,birth,introduction,location}) => post(`user/update`, {id,username,sex,phoneNum,email,birth,introduction,location}),
  updateUserPassword: ({id,username,oldPassword,password}) => post(`user/updatePassword`, {id,username,oldPassword,password}),
  // Trả về người dùng theo ID
  getUserOfId: (id) => get(`user/detail?id=${id}`),
  // Cập nhật ảnh đại diện
  uploadUrl: (userId) => `${getBaseURL()}/user/avatar/update?id=${userId}`,

  // =======================> API Danh sách phát
  // Lấy tất cả danh sách phát
  getSongList: () => get("songList"),
  // Lấy loại danh sách phát
  getSongListOfStyle: (style) => get(`songList/style/detail?style=${style}`),
  // Trả về danh sách phát có tiêu đề chứa từ khóa
  getSongListOfLikeTitle: (keywords) => get(`songList/likeTitle/detail?title=${keywords}`),
  // Trả về các bài hát trong danh sách phát theo ID
  getListSongOfSongId: (songListId) => get(`listSong/detail?songListId=${songListId}`),

  // =======================> API Ca sĩ
  // Trả về tất cả ca sĩ
  getAllSinger: () => get("singer"),
  // Phân loại ca sĩ theo giới tính
  getSingerOfSex: (sex) => get(`singer/sex/detail?sex=${sex}`),

  // =======================> API Yêu thích
  // Trả về danh sách yêu thích của người dùng
  getCollectionOfUser: (userId) => get(`collection/detail?userId=${userId}`),
  // Thêm bài hát vào yêu thích (type: 0 = bài hát, 1 = danh sách phát)
  setCollection: ({userId,type,songId}) => post(`collection/add`,{userId,type,songId}),

  deleteCollection: (userId, songId) => deletes(`collection/delete?userId=${userId}&&songId=${songId}`),

  isCollection: ({userId, type, songId}) => post(`collection/status`, {userId, type, songId}),

  // =======================> API Đánh giá
  // Gửi đánh giá
  setRank: ({songListId,consumerId,score}) => post(`rankList/add`, {songListId,consumerId,score}),
  // Lấy đánh giá của danh sách phát
  getRankOfSongListId: (songListId) => get(`rankList?songListId=${songListId}`),
  // Lấy đánh giá danh sách phát của người dùng
  getUserRank: (consumerId, songListId) => get(`/rankList/user?consumerId=${consumerId}&songListId=${songListId}`),

  // =======================> API Bình luận
  // Thêm bình luận
  setComment: ({userId,content,songId,songListId,nowType}) => post(`comment/add`, {userId,content,songId,songListId,nowType}),
  // Xóa bình luận
  deleteComment: (id) => get(`comment/delete?id=${id}`),
  // Thích bình luận
  setSupport: ({id,up}) => post(`comment/like`, {id,up}),
  // Trả về tất cả bình luận
  getAllComment: (type, id) => {
    let url = "";
    if (type === 1) {
      url = `comment/songList/detail?songListId=${id}`;
    } else if (type === 0) {
      url = `comment/song/detail?songId=${id}`;
    }
    return get(url);
  },

  // =======================> API Bài hát
  // Trả về bài hát theo ID
  getSongOfId: (id) => get(`song/detail?id=${id}`),
  // Trả về bài hát theo ID ca sĩ
  getSongOfSingerId: (id) => get(`song/singer/detail?singerId=${id}`),
  // Trả về bài hát theo tên ca sĩ
  getSongOfSingerName: (keywords) => get(`song/singerName/detail?name=${keywords}`),
  // Tải nhạc
  downloadMusic: (url) => get(url, { responseType: "blob" }),

  //======================> Tối ưu API thích để tránh thích trùng lặp

  testAlreadySupport:({commentId,userId}) => post(`userSupport/test`, {commentId,userId}),

  deleteUserSupport:({commentId,userId}) => post(`userSupport/delete`, {commentId,userId}),

  insertUserSupport:({commentId,userId}) => post(`userSupport/insert`, {commentId,userId}),

  //Lấy tất cả banner
  getBannerList: () => get("banner/getAllBanner")
};



export { HttpManager };
