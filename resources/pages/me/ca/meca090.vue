<template>
<whmoni ref="wh" :heightWareHouse="_calculateHeight(formContainerHeight,75)" :headerstock="headerstock" :headerlist="headerlist" :headerDetail="headerDetail" :warehouseTitle="warehouseTitle" :transactionMonitoring="transactionMonitoring" :masterpara1="[]" :masterpara2="[]" :detailpara1="[]" :detailpara2="[]" :masterproc03="masterproc1" :masterproc02="masterproc2" :detailproc1="detailproc1" :detailproc2="detailproc2" :storagePk="storagePk" @onclick="onSearch" :test="test" :arrGetStock="arrGetStock"></whmoni>
</template>

<script>
import moment from "moment";
import wh_moni from "@/components/part/me/ca/meca090_monitoring";
export default {
  layout: "default",
  middleware: "user",
  components: {
    whmoni: wh_moni,
  },
  data: () => ({
    arrGetStock: [],
    totalStockTon: 0,
    totalStockPallet: 0,
    headerstock: [],
    headerlist: [],
    headerDetail: [],
    warehouseTitle: "FINISHED GOODS",
    transactionMonitoring: [],
    // transactionMonitoring: [ [ { title: "INCOMING", color: "#00b050", fontColor: "#000000", type: "FINISHED_INCOM", transType: "IN", total: "TOTAL_INCOM", title_viet: "NHẬP KHO" }, { title: "WAITING INCOMING", color: "#e46c0a", fontColor: "#000000", type: "WAITING_INCOM", transType: "WAIT_IN", total: "TOTAL_INCOM", title_viet: "CHỜ NHẬP KHO" }, { title: "RE-LOCATION", color: "#7f7f7f", fontColor: "#ffffff", type: "RE_LOCATION", transType: "TRANS_IN", title_viet: "ĐỔI VỊ TRÍ" }, { title: "GOOD RETURN", color: "#7f7f7f", fontColor: "#ffffff", type: "RETURN", transType: "TRANS_OUT", title_viet: "HÀNG TRẢ LẠI" }, ],  [ { title: "OUTGO", color: "#00b050", fontColor: "#000000", type: "FINISHED_OUTGO", transType: "OUT", total: "TOTAL_OUTGO", title_viet: "XUẤT KHO" }, { title: "WAITING OUTGO", color: "#e46c0a", fontColor: "#000000", type: "WAITING_OUTGO", transType: "WAIT_OUT", total: "TOTAL_OUTGO", title_viet: "CHỜ XUẤT KHO" }, { title: "STOCK (TON)", color: "#984807", fontColor: "#ffffff", type: "STOCK", transType: "STOCK", title_viet: "TỒN KHO (TẤN)" }, { title: "STOCK (PALLET)", color: "#984807", fontColor: "#ffffff", type: "STOCK_PALLET", transType: "STOCK_PALLET", title_viet: "TỒN KHO (PALLET)" }, ], ],
    masterpara: [],
    masterpara2: [],
    detailpara: [],
    masterproc1: 'LG_SEL_MECA090_6_NOCACHE',
    masterproc2: 'LG_SEL_8050080_9_NOCACHE',
    // detailproc1: 'LG_SEL_8050080_10_NOCACHE',
    detailproc1: 'LG_SEL_MECA090_1_NOCACHE',
    detailproc2: "LG_SEL_8050080_8_NOCACHE",
    storagePk: 1242, //finished goods (Location parent name: Product & Packing Material)
    test: 0,
    currentDate: moment(new Date()).format("YYYYMMDD"),
  }),
  created() {
    this.createHeader();
    this.createHeader2();
    this.transMonitoring({
      item_code: '',
      slip_no: '',
      date_time: this.currentDate,
      type01: 'ALL'
    })
  },
  watch: {},
  computed: {
    masterContainerHeight() {
      return this.formContainerHeight;
    },
    detailContainerHeight() {
      return this.formContainerHeight / 2;
    },
  },
  mounted() {},

  beforeDestroy() {},
  methods: {
    async onSearch(data) {
      await this.transMonitoring(data.item)
    },
    async transMonitoring(item) {
      this.getFullStockAndPallet(item)
    },
    async getFullStockAndPallet(item) {
      const dsoGetStock = {
        type: "list",
        selpro: "LG_SEL_MECA090_4_NOCACHE",
        para: [item.date_time,item.date_time,'20','142','Y','108','','N','ENG','N','N','Y','N','N','','','','10','','','22134','3874'],
        // para: [this.currentDate,this.currentDate,'20','142','Y','108','','N','ENG','N','N','Y','N','N','','','','10','','','22134','3874'],
      };
      let resGetStock = await this._dsoCall(dsoGetStock, "select", false);
      this.totalStockTon = 0
      this.totalStockPallet = 0
      resGetStock.forEach(ee1 => {
        if (item.type01 == "ALL") {
          this.totalStockTon += parseInt(ee1.END_QTY)
          this.totalStockPallet += parseInt(ee1.PALLET)
        } if (item.type01 == "OTHER") {
          if (ee1.ITEM_NAME.indexOf("AUTO") == -1 && ee1.ITEM_NAME.indexOf("GENT") == -1 && ee1.ITEM_NAME.indexOf("JSS") == -1 && ee1.ITEM_NAME.indexOf("ZF") == -1) {
            this.totalStockTon += parseInt(ee1.END_QTY)
            this.totalStockPallet += parseInt(ee1.PALLET)
          }
        } else {
          if (ee1.ITEM_NAME.indexOf(item.type01) > -1) {
            this.totalStockTon += parseInt(ee1.END_QTY)
            this.totalStockPallet += parseInt(ee1.PALLET)
          }
        }
      });
      this.arrGetStock = resGetStock
      // this.loadStatus01(item)
    },
    createHeader() {
      this.headerstock = [{ field: "INDEX", width: 80, title: "No", alignment: "center" }, 
        { field: "ITEM_CODE", width: 120, title: "item_code", alignment: "left", }, 
        { field: "ITEM_NAME", width: 300, title: "item_name", alignment: "left", }, 
        { field: "PK", width: 80, title: "revision", alignment: "center", hidden: true, visible: false,}, 
        { field: "UOM", width: 80, title: "uom", alignment: "center" },
        { field: "STOCK_QTY", width: 120, title: "qty", alignment: "right", type: "number", summaryType: "sum", }, 
        { field: "PALLET_QTY", width: 100, title: "pallet_qty", type: "number", alignment: "right", summaryType: "sum", }, 
        { field: "LOC_COUNT", width: 100, title: "loc_count", type: "number", alignment: "right", summaryType: "sum", }, 
      ];
      this.headerlist = [{ field: "INDEX", width: 50, title: "No", alignment: "center" }, 
        { field: "REQ_NO", width: 150, title: "req_no", alignment: "left" }, 
        { field: "TLG_IT_ITEM_PK", width: 100, title: "tlg_it_item_pk", hidden: true, }, 
        { field: "ITEM_CODE", width: 100, title: "item_code", alignment: "left", }, 
        { field: "ITEM_NAME", width: 250, title: "item_name", alignment: "left", }, 
        { field: "UOM", width: 80, title: "uom", alignment: "center" }, 
        { field: "QTY", width: 120, title: "qty", alignment: "right", type: "number", summaryType: "sum", }, ];
    },
    async createHeader2() {
      this.headerDetail = [{ field: "INDEX", width: 50, title: "No", alignment: "center" }, 
        { field: "LOCATION_ID", width: 150, title: "location", alignment: "left", }, 
        { field: "QTY", width: 100, title: "qty", type: "number", alignment: "right", summaryType: "sum", }, 
        { field: "BOX", width: 100, title: "box", alignment: "left" }, 
        { field: "BARCODE", width: 100, title: "pallet", alignment: "left" }, ];
    },
  },
};
</script>

<style>
</style>
