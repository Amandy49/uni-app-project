"use strict";
const common_vendor = require("../../common/vendor.js");
const _sfc_main = {
  data() {
    return {
      title: "Hello mandy",
      //轮播图数据
      pictures: [
        { id: "1", url: "/static/1.jpg" },
        { id: "2", url: "/static/2.jpg" },
        { id: "3", url: "/static/3.jpg" },
        { id: "4", url: "/static/4.jpg" },
        { id: "5", url: "/static/5.jpg" },
        { id: "6", url: "/static/6.jpg" },
        { id: "7", url: "/static/7.jpg" },
        { id: "8", url: "/static/8.jpg" }
      ]
    };
  },
  onLoad() {
  },
  methods: {
    onPreviewImage(url) {
      common_vendor.wx$1.previewImage({
        urls: this.pictures.map((v) => url),
        current: url
      });
    }
  }
};
function _sfc_render(_ctx, _cache, $props, $setup, $data, $options) {
  return {
    a: common_vendor.f($data.pictures, (item, k0, i0) => {
      return {
        a: common_vendor.o(($event) => $options.onPreviewImage(item.url), item.id),
        b: item.url,
        c: item.id
      };
    })
  };
}
const MiniProgramPage = /* @__PURE__ */ common_vendor._export_sfc(_sfc_main, [["render", _sfc_render]]);
wx.createPage(MiniProgramPage);
//# sourceMappingURL=../../../.sourcemap/mp-weixin/pages/index/index.js.map
