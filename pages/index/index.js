// index.js
var appData = getApp();
// console.log(appData);
Page({
  data: {
   url:appData.globalData.url,
   swiperDataArr:[],
   freeCourseList:[],
   boutiqueCourseList:[],
   discountCourseList:[]
  },
  onLoad(){
    this.getDataSwiper(),
    //  console.log(appData);
    this.getDataCourseList("free",1,5),//免费课程
    this.getDataCourseList("boutique",1,6),//精品课程
    this.getDataCourseList("discount",1,7)//限时折扣视频
  },
  // 跳转到搜索界面
  jumpSearch(){
    wx.navigateTo({
      url: '/pages/search/search',
    })
  },
  
  // 跳转到更多课程页面
  goToMoreCourse(event) {
    const type = event.currentTarget.dataset.type;
    const title = event.currentTarget.dataset.title;
    wx.navigateTo({
      url: `/pages/courseList/courseList?type=${type}&title=${title}`
    });
  },
  // 自定义函数
  // 获取轮播图数据
  getDataSwiper(){
    // console.log(123);
    wx.request({
      url: `${this.data.url}/weChat/applet/course/banner/list?number=3`,
      method:"GET",
      // header:{},
      // data:"",
      success:(res)=>{
        // console.log(res);
        if (res.data.code==0) {
          //成功
          this.setData({
            swiperDataArr:res.data.data
          })
        } else {
          //失败
          wx.showToast({
            title: '轮播图获取失败！',
            icon:"error"
          })
        }
      }
    })
  },
  //获取首页课程列表
  getDataCourseList(type,pageNum,pageSize){
    wx.request({
      url: `${this.data.url}/weChat/applet/course/list/type`,
      method:"POST",
      header:{
        "Content-Type":"application/x-www-form-urlencoded"
      },
      data:{
        type,
        pageNum,
        pageSize
      },
      success:(res)=>{
        // console.log(res);
        if (res.data.code==0) {
          if(type=="free"){
            this.setData({
              freeCourseList:res.data.rows
            })
          }
          if(type=="boutique"){
            this.setData({
              boutiqueCourseList:res.data.rows
            })
          }
          if(type=="discount"){
            this.setData({
              discountCourseList:res.data.rows
            })
          }
        } else {
          wx.showToast({
            title: '请求失败',
            icon:"error"
          })
        }
      }
    })
  },
  goToDetail(event){
    var courseId = event.currentTarget.dataset.courseId;
    wx.request({
      url: `${this.data.url}/pc/course/detail/${courseId}`,
      method:"GET",
      success: (res) => {
        // 请求成功后的处理逻辑
        if (res.data.code == 0) {
          let courseDetail = res.data.data; // 假设课程详情数据在 res.data.data 中
          wx.navigateTo({
            url: `/pages/courseDetail/courseDetail?courseId=${courseId}&detailData=${encodeURIComponent(JSON.stringify(courseDetail))}`
          });
          console.log(res);
        } else {
          // 处理错误情况
          wx.showToast({
            title: '获取课程详情失败',
            icon: 'none'
          });
        }
      },
      fail: (err) => {
        // 请求失败的处理逻辑
        wx.showToast({
          title: '网络请求失败',
          icon: 'none'
        });
      }
    })

  }
})
