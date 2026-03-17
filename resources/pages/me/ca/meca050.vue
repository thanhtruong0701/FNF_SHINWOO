<!-- ================================================================= BEGIN DESIGN LAYOUT======================================================================================= -->
<template>
  <v-container fluid class="py-0 px-1" v-resize="onResize">
    <v-card outlined >
      <v-row dense align="center" justify="space-between">
        <v-col cols="12">
          <v-card outlined>
            <v-container fluid>
              <div class="d-flex flex-column justify-center">
                <v-container fluid class="">
                  <v-row dense justify="space-start">
                    <v-col lg="2" cols="12">
                      <BaseInput  :label="$t('storage')" v-model="storage" />
                    </v-col>
                    <v-col lg="2" cols="12">
                      <BaseInput  :label="$t('location')" v-model="location" />
                    </v-col>
                    <v-col lg="2" cols="12">
                      <BaseInput  :label="$t('item_code')" v-model="item_code" />
                    </v-col>
                       <v-col lg="2" cols="12">
                     
                    </v-col>
                    <v-col lg="2" cols="12">
                      <v-btn
                       
                        :disabled="isProcessing"
                        color="blue-grey"
                        class="white--text"
                        @click="parentMonitoring()"
                      >
                        search
                        <v-icon right dark> mdi-magnify </v-icon>
                      </v-btn>
                       <v-btn
                     
                        :disabled="isProcessing"
                        color="blue-grey"
                        class="white--text"
                        @click="parentMonitoring()"
                      >
                        print
                      </v-btn>
                    </v-col>
                   
                    
                  </v-row>
                </v-container>
              </div>
            </v-container>
          </v-card>
        </v-col>
      </v-row>

      <v-row dense align="center" justify="space-between">
        <v-col cols="12">
          <v-card outlined>
            <v-container fluid>
              <div class="d-flex flex-column justify-center">
                <v-container fluid class="">
                  <v-row dense justify="space-start">
                    <v-col lg="4" cols="12">
                    
                   
                        <v-btn width="100%" color="#2BFF64"  class="d-flex justify-start" @click="onTransactionsClick('IN','income')">{{$t("in")}}:{{transactionsObj.INCOME_QTY==undefined?0:transactionsObj.INCOME_QTY.toLocaleString("en", {   
    minimumFractionDigits: 0,
    maximumFractionDigits: 0,
})}}</v-btn>
                     
                    </v-col>
                    <v-col lg="4" cols="12">
                  
                        <v-btn width="100%"  color="#94292C"  class="d-flex justify-start white--text"  @click="onTransactionsClick('OUT','outcome')">{{$t("out")}}: {{transactionsObj.OUTGO_QTY==undefined?0:transactionsObj.OUTGO_QTY.toLocaleString("en", {   
    minimumFractionDigits: 0,
    maximumFractionDigits: 0,
})}}</v-btn>
                    
                    </v-col>
                    <v-col lg="2" cols="12">
                   
                        <v-btn width="100%"  color="#2BFF64"  class="d-flex justify-start"  @click="onTransactionsClick('TRANS_IN','trans-in')">{{$t("transfer_in")}}: {{transactionsObj.TRANS_IN_QTY==undefined?0:transactionsObj.TRANS_IN_QTY.toLocaleString("en", {   
    minimumFractionDigits: 0,
    maximumFractionDigits: 0,
})}}</v-btn>
                 
                    </v-col>
                      <v-col lg="2" cols="12">
               
                        <v-btn width="100%"  color="#94292C"   class="d-flex justify-start white--text" @click="onTransactionsClick('TRANS_OUT','trans-out')">{{$t("transfer_out")}}: {{transactionsObj.TRANS_OUT_QTY==undefined?0:transactionsObj.TRANS_OUT_QTY.toLocaleString("en", {   
    minimumFractionDigits: 0,
    maximumFractionDigits: 0,
})}}</v-btn>
                   
                    </v-col>
                 
                  </v-row>
                  <v-row dense justify="space-start">
                    <v-col lg="4" cols="12">
                  
                        <v-btn width="100%"  color="#6CE08B"  class="d-flex justify-start" @click="onTransactionsClick('PROD_IN','prod-in')">{{$t("product_income")}}: {{transactionsObj.PROD_IN_QTY==undefined?0:transactionsObj.PROD_IN_QTY.toLocaleString("en", {   
    minimumFractionDigits: 0,
    maximumFractionDigits: 0,
})}}</v-btn>
                     
                    </v-col>
                    <v-col lg="4" cols="12">
                   
                        <v-btn width="100%"  color="#4079FF"  class="d-flex justify-start" @click="onTransactionsClick('DELI','deli')">{{$t("delivery")}}: {{transactionsObj.DELI_QTY==undefined?0:transactionsObj.DELI_QTY.toLocaleString("en", {   
    minimumFractionDigits: 0,
    maximumFractionDigits: 0,
})}}</v-btn>
                  
                    </v-col>
                    <v-col lg="4" cols="12">
                    
                        <v-btn width="100%"  color="#E0C37E" class="d-flex justify-start" @click="onTransactionsClick('ALL','all')">{{$t("all_transaction")}}: {{transactionsObj.ALL_QTY==undefined?0:transactionsObj.ALL_QTY.toLocaleString("en", {   
    minimumFractionDigits: 0,
    maximumFractionDigits: 0,
})}}</v-btn>
                  
                    </v-col>
                
                  </v-row>
                </v-container>
              </div>
            </v-container>
          </v-card>
        </v-col>
      </v-row>
        <v-row dense >
        <v-col cols="12">
          <v-card outlined  :height="masterContainerHeight">
      
                   <v-row fluid :height="detailContainerHeight">
               <v-col cols="8" >
                 <BaseTabs  ref="baseTabsRefs">
              <BaseTab :name="$t(tabsName)" :tabname="tabsName" :eager="true">
                 <BaseGridView
                 ref="grdData"
                  :header="header"
                  sel_procedure="LG_SEL_8050080_9_NOCACHE"
                  :multiselect="true"
                  :headertype="1"
                  :filter_paras="[this.currentDate, this.transType]"
                  :height="detailContainerHeight"
                  :showaggregatestop="true"
                 @cellDblClick="onDblClickCell"
                />
              </BaseTab>
            </BaseTabs>  
               </v-col>
               <v-col cols="4"  fluid>
                
                  <table
                border="1"
                cellspacing="0"
                cellspadding="0"
                style="height: 20%; width: 100%"
              >
          
                <tr  height="20%">
                   <td width= "20%"><span style="background-color:#b7dee8" class="item3">Item Code</span></td>
                   <td width= "80%" ><span class="item3">{{itemCode}}</span></td>
                </tr>
                  <tr  height="20%">
                   <td ><span style="background-color:#b7dee8" class="item3">Item Name</span></td>
                   <td ><span class="item3">{{itemName}}</span></td>
                </tr>
                <tr  height="20%">
                   <td ><span style="background-color:#b7dee8" class="item3">Revision</span></td>
                   <td ><span class="item3">{{revision}}</span></td>
                </tr>
                 <tr  height="20%">
                   <td ><span style="background-color:#b7dee8" class="item3" >Partner</span></td>
                   <td ><span class="item3">{{partner}}</span></td>
                </tr>
                 <tr  height="20%">
                   <td ><span style="background-color:#b7dee8" class="item3">Lot No</span></td>
                   <td ><span class="item3">{{lotNo}}</span></td>
                </tr>

              </table>

                 <BaseGridView
                  ref="grdDataDetail"
                  :header="headerDetail"
                  sel_procedure="LG_SEL_8050080_10_NOCACHE"
                  :multiselect="true"
                  :headertype="1"
                  :filter_paras="[this.currentDate,this.lotNo,this.transType]"
                  :height="detailContainerHeight"
                  :showaggregatestop="true"
           
                />

               </v-col>
            </v-row>
  
      
          </v-card>
        </v-col>
      </v-row>
    </v-card>
   
  </v-container>
</template>

<!-- ================================================================= END DESIGN LAYOUT & BEGIN SCRIPT ========================================================================= --> 

<script>
import moment from "moment";
import Warehouse_group from "@/components/part/80/50/8050080_warehouse_group";
import Rack_group from "@/components/part/80/50/8050080_rack_group";
export default {
  /*############### DEFAULT #######################*/
  layout: "default",
  middleware: "user",
  /*############### components ####################*/
  components: {
    warehousegroup: Warehouse_group,
    rackgroup: Rack_group,
    DynamicDialog: () => import("@/components/dialog/DynamicDialog_B"),
  },
  /*############### data ##########################*/
  data: () => ({
    dynamicHeader: [],
    lstStorage: [],
    lstBorder: [],
    lstRack: [],
    lstLabels: [],
    lstParent: [],

    data: null,
    maxRow: 0,
    maxCol: 0,
    mapType: "warehouse",
    transType:'IN',

    itemCode:"",
    itemName:"",
    revision:"",
    partner:"",
    itemPk:"",
    lotNo:"",


    item_code: null,
    item_name: null,
    item_code2: null,
    item_name2: null,
    whPK: null,
    storagePK: 0,
    ParentArr: [],
    ParentTotalObj: {},
    ChildrenArr: [],
    ChildrenTotalObj: {},
    transactionsObj: {},

    scale: 0.6,
    scale2: 0.35,

    currentDate: moment(new Date()).format("YYYYMMDD"),

    tmp: [],
    isStart: true,

    lstCompany:22134,
     labelsBorder:0,
     showaggregatestop:false
  }),
  /*############### created #######################*/
  created() {
    this.parentMonitoring();
        this.createHeader()
     this.createHeader2()
     
    // this.reLoad()
  },
  /*############### watch ######################*/
  watch: {},
  /*############### computed ######################*/
  computed: {
    masterContainerHeight() {
      return this.formContainerHeight;
    },
    detailContainerHeight() {
      return this.formContainerHeight / 2;
    },
  
  },
  /*############### mounted #######################*/
  mounted() {},

  /*############### methods #######################*/
  beforeDestroy() {
  },
  methods: {
    async reLoad() {
      this.parentMonitoring();
      await this.wait(300000);
      this.reLoad();
    },
    onTransactionsClick(transType, type) {
      this.transType=transType
       this.$refs.grdData.loadData();


    },

     onDblClickCell(data){
       this.lotNo=data.data["LOT_NO"]
        this.itemCode=data.data["ITEM_CODE"]
        this.itemName=data.data["ITEM_NAME"]
        this.itemPk=data.data["PK"]
       // this.revision=data.data["ITEM_CODE"]
       // this.partner=data.data["ITEM_CODE"]
        this.$refs.grdDataDetail.loadData();
      
      },
      createHeader() {
      this.header =  [
          { field: "INDEX", width: 50, title: "No", alignment: "center" },
         // {  field: "STORAGE_NAME",  width: 80,  title: "storage",  alignment: "center",},
          {  field: "ITEM_CODE",  width: 100,  title: "item_code",  alignment: "left",},
          {  field: "ITEM_NAME",  width: 250,  title: "item_name",  alignment: "left",},
          {  field: "REVISION",  width: 80,  title: "revision",  alignment: "center",},
          {  field: "UOM", width: 80, title: "uom", alignment: "center" },
          {  field: "LOT_NO",  width:  150,  title: "lot_no",  alignment: "left",},
          {  field: "QTY",  width: 120,  title: "qty",  alignment: "right",type:'number',summaryType:'sum'},
          {  field: "PALLET_QTY",  width: 80,  title: "pallet_qty",type:'number',alignment: "right",summaryType:'sum'},
          {  field: "LOC_QTY",  width: 80,  title: "loc_count",type:'number',alignment: "right",summaryType:'sum'},
          {  field: "PARTNER",  width: 80,  title: "partner",  alignment: "left",},
  
          
          ];
          },
             async createHeader2() {
      this.headerDetail =  [
         { field: "INDEX", width: 50, title: "No", alignment: "center" },
          {  field: "LOCATION_ID",  width: 150,  title: "location",  alignment: "left",},
          {  field: "QTY",  width: 100,  title: "qty",type:'number',alignment: "right",summaryType:'sum'},
          {  field: "BOX",  width: 100,  title: "box",  alignment: "left",},
          {  field: "BARCODE", width: 100, title: "pallet", alignment: "left" },
  
          
          ];
          },


    callBackDynamicDialog(item) {
      let selectedRows = item;
    },

    async parentMonitoring() {
      let param2 = [moment(this.currentDate).format("YYYYMMDD")];

      const dso2 = {
        type: "grid",
        selpro: "LG_SEL_8050080_6",
        para: param2,
      };
      let transactions = await this._dsoCall(dso2, "select", false);

      this.transactionsObj = {
        PROD_IN_QTY: transactions.reduce((accumulator, object) => {
          return accumulator + object.PROD_IN_QTY;
        }, 0),
        INCOME_QTY: transactions.reduce((accumulator, object) => {
          return accumulator + object.INCOME_QTY;
        }, 0),
        OUTGO_QTY: transactions.reduce((accumulator, object) => {
          return accumulator + object.OUTGO_QTY;
        }, 0),
        TRANS_IN_QTY: transactions.reduce((accumulator, object) => {
          return accumulator + object.TRANS_IN_QTY;
        }, 0),
        TRANS_OUT_QTY: transactions.reduce((accumulator, object) => {
          return accumulator + object.TRANS_OUT_QTY;
        }, 0),
        DELI_QTY: transactions.reduce((accumulator, object) => {
          return accumulator + object.DELI_QTY;
        }, 0),
        ALL_QTY: transactions.reduce((accumulator, object) => {
          return accumulator + object.ALL_QTY;
        }, 0),
      };

    },

  


   
  },
};
/*==================================================================== END export default  ========================================================================================*/
</script>
<!-- ================================================================= END SCRIPT  ============================================================================================== -->
<style>
.abc {
  overflow-x: auto;
}
.itemTable {
  display: flex;
  align-items: right;
  justify-content: right;
  height: 100% !important;
  width: 100% !important;
  text-align: right;
  font-size: 40px;
}
.itemTable3 {
  display: flex;
  align-items: left;
  justify-content: left;
  height: 100% !important;
  width: 100% !important;
  text-align: left;
  font-size: 40px;
}
.itemTable2 {
  display: flex;
  align-items: center;
  justify-content: center;
  height: 100% !important;
  width: 100% !important;
  text-align: center;
  font-size: 25px;
  font-weight: bold;
}
.itemTable4 {
  display: flex;
  align-items: right;
  justify-content: right;
  height: 100% !important;
  width: 100% !important;
  text-align: right;
  font-size: 25px;
  font-weight: bold;
}
.item {
  display: flex;
  align-items: right;
  justify-content: right;
  height: 100% !important;
  width: 100% !important;
  text-align: right;
  font-size: 15px;
}
.item3 {
  display: flex;
  align-items: left;
  justify-content: left;
  height: 100% !important;
  width: 100% !important;
  text-align: left;
  font-size: 15px;
}
.item2 {
  display: flex;
  align-items: center;
  justify-content: center;
  height: 100% !important;
  width: 100% !important;
  text-align: center;
  font-size: 15px;
  font-weight: bold;
}
.abc ::-webkit-scrollbar {
  background: #fff;
  width: 150px;
  height: 150px;
}
</style>