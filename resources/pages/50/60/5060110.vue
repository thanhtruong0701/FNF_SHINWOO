<template>
  <v-container fluid class="px-2 pt-0" v-resize="onResize">
    <v-row dense>
      <v-col md="12">
        <BaseTabs>
          <BaseTab :name="$t('checking_01')" eager>
            <v-card class="pa-2 pt-0">
              <v-row align="center" justify="space-between" class="pt-2">
                <v-col md="2" class="pt-0">
                  <BaseSelect
                    :label="$t('company')"
                    v-model="common.lstCompany"
                    :lstData="dataList.lstCompany1"
                    item-text="TEXT"
                    item-value="PK"                   
                  />                
                </v-col>  
                <v-col cols="2" class="pt-0">              
                        <BaseDatePicker v-model="common.dtDateFrom" start :label="$t('stock_date_from')"></BaseDatePicker>                                        
                </v-col>
                <v-col cols="2" class="pt-0">
                  <BaseDatePicker v-model="common.dtDateTo" default :label="$t('stock_date_to')"></BaseDatePicker> 
                </v-col>
                <v-col md="2" class="pt-0">
                    <BaseSelect :label="$t('warehouse_group')" v-model="common.lstWHGroup" :lstData="dataList.lstWHGroup" item-text="CODE_NM" item-value="CODE" @change="onChangeWHType($event)" :text_all="$t('all')" />
                </v-col>
                <v-col md="2" class="pt-0">
                    <BaseSelect :label="$t('warehouse')" v-model="common.lstWareHouse" :lstData="dataList.lstWareHouse" item-text="WH_NAME" item-value="PK" :text_all="$t('all')" />
                </v-col>
                <v-col md="2" class="pt-0">
                  <BaseCheckbox :label="$t('group_warehouse')" true-value="Y" false-value="N" v-model="common.chk_Group_WH" /> 
                </v-col>  
              
                        
              </v-row>
              <v-row align="center" justify="space-between" class="pt-0">
                <v-col md="2" class="pt-0">
                    <BaseSelect :label="$t('wh_tree')" v-model="common.lstWHTree" :lstData="dataList.lstWHTree" item-text="NAME_TYPE" item-value="PK" />
                </v-col>
                <v-col md="2" class="pt-0">
                    <BaseSelect :label="$t('item_group')" v-model="common.lstItemGroup" :lstData="dataList.lstItemGroup" item-text="GRP_NM" item-value="PK" :text_all="$t('all')" />
                </v-col>   
                <v-col md="2" class="pt-0">
                    <BaseInput :label="$t('item')" v-model="common.txtItem" />
                </v-col>
                <v-col md="2" class="pt-0">
                  <BaseCheckbox :label="$t('show_lot_no')" true-value="Y" false-value="N" v-model="common.chk_lot_no" /> 
                </v-col>  
                <v-col cols="2" class="pt-0">
                  <BaseInput
                      v-model="common.txtLotNo"
                      :label="$t('lot_no')"
                      :disabled="common.chk_lot_no =='N'"
                    />                    
                </v-col> 
                <v-col cols="2" class="pt-0">
                  <v-row justify="end" class="mr-1">
                    <BaseButton icon_type="search" :btn_text="$t('search')" :disabled="isProcessing" @onclick="OnSearch(1)"/>
                  </v-row>
                </v-col>
              
              </v-row>
            </v-card>    


            <v-row align="center" justify="space-between" class="pa-1">
              <v-col cols="12" class="pa-1">
                <DataGridView ref="grdDetail31" 
                  column-resizing-mode="widget" 
                  :auto_load="false" select_mode="MultipleHideBox" 
                  :max_height="this.windowHeight * 0.71" 
                
                  :header="[                                    
                      {dataField: 'SEQ', width: 50,caption: this.$t('seq_no'),allowEditing: false },
                      {dataField: 'WH_NAME', width: 180,caption: this.$t('wh_name'),allowEditing: false},
                      {dataField: 'ITEM_CODE', width: 100,caption: this.$t('item_code'),allowEditing: false, visible: (isShowHideCols == 'Y')},
                      {dataField: 'ITEM_NAME', width: 180,caption: this.$t('item_name'),allowEditing: false, visible: (isShowHideCols == 'Y')},
                      {dataField: 'LOT_NO', width: 120,caption: this.$t('lot_no'),allowEditing: false,visible: (isShowHideLotNo == 'Y' && isShowHideCols == 'Y')},
                      {caption: $t('erp_stock'),alignment: 'center',
                          columns: [
                            {dataField: 'ERP_BEGIN_QTY',caption: this.$t('begin'),allowEditing: false, formatFloat: 0,visible: true},
                            {dataField: 'ERP_IN_QTY',caption: this.$t('in'),allowEditing: false, formatFloat: 0,visible: true},
                            {dataField: 'ERP_OUT_QTY',caption: this.$t('out'),allowEditing: false, formatFloat: 0,visible: true},
                            {dataField: 'ERP_END_QTY',caption: this.$t('end'),allowEditing: false, formatFloat: 0,visible: true},
                          ],
                      },
                      {caption: $t('mes_stock'),alignment: 'center',
                          columns: [
                            {dataField: 'MES_BEGIN_QTY',caption: this.$t('begin'),allowEditing: false, formatFloat: 0,visible: true},
                            {dataField: 'MES_IN_QTY',caption: this.$t('in'),allowEditing: false, formatFloat: 0,visible: true},
                            {dataField: 'MES_OUT_QTY',caption: this.$t('out'),allowEditing: false, formatFloat: 0,visible: true},
                            {dataField: 'MES_END_QTY',caption: this.$t('end'),allowEditing: false, formatFloat: 0,visible: true},
                          ],
                      },
                      
                      {caption: $t('bal_erp_mes'),alignment: 'center',
                          columns: [
                            {dataField: 'BAL_BEGIN_QTY',caption: this.$t('begin'),allowEditing: false, formatFloat: 0,visible: true},
                            {dataField: 'BAL_IN_QTY',caption: this.$t('in'),allowEditing: false, formatFloat: 0,visible: true},
                            {dataField: 'BAL_OUT_QTY',caption: this.$t('out'),allowEditing: false, formatFloat: 0,visible: true},
                            {dataField: 'BAL_END_QTY',caption: this.$t('end'),allowEditing: false, formatFloat: 0,visible: true},
                          ],
                      },        
                    ]"
                  sel_procedure="LG_SEL_5060110_01_1_NC" 
                  :filter_paras="[
                                common.lstCompany,     
                                common.dtDateFrom,
                                common.dtDateTo,                                                                                     
                                common.lstWHGroup,
                                common.lstWareHouse ,
                                common.lstWHTree,
                                common.lstItemGroup,
                                common.txtItem,
                                common.chk_lot_no,
                                common.txtLotNo,
                                this.user.PK,
                                common.chk_Group_WH,
                                ]"  
                  @onRowPrepared = "onRowPreparedGrid31"
                  @setDataSource="onAfterLoad" 
                  />                     
              </v-col>
            </v-row>
          </BaseTab>
          <BaseTab :name="$t('checking_02')" eager>
               <v-card class="pa-2 pt-0">
              <v-row align="center" justify="space-between" class="pt-2">
                <v-col md="3" class="pt-0">
                  <BaseSelect
                    :label="$t('company')"
                    v-model="common.lstCompany"
                    :lstData="dataList.lstCompany1"
                    item-text="TEXT"
                    item-value="PK"                   
                  />                
                </v-col>  
                <v-col cols="2" class="pt-0">              
                        <BaseDatePicker v-model="dtDateFrom2" start :label="$t('stock_date_from')"></BaseDatePicker>                                        
                </v-col>
                <v-col cols="2" class="pt-0">
                  <BaseDatePicker v-model="dtDateTo2" default :label="$t('stock_date_to')"></BaseDatePicker> 
                </v-col>
                 <v-col md="2" class="pt-0">
                    <BaseInput :label="$t('item')" v-model="txtItem2" />
                </v-col>
                <v-col cols="3" class="pt-0">
                  <v-row justify="end" class="mr-1">
                    <BaseButton icon_type="search" :btn_text="$t('search')" :disabled="isProcessing" @onclick="OnSearch(2)"/>
                  </v-row>
                </v-col>              
                        
              </v-row>
             
            </v-card>    
            <v-row align="center" justify="space-between" class="pt-0">
                <v-col cols="12" class="pt-0">
                  <DataGridView ref="grdDetail21" 
                    column-resizing-mode="widget" 
                    :auto_load="false" select_mode="MultipleHideBox" 
                    :max_height="this.windowHeight * 0.73" 
                    :header="dataList.headerGrid21" 
                    sel_procedure="LG_SEL_5060110_02_1_NC" 
                    :filter_paras="[
                                  common.lstCompany,
                                  dtDateFrom2,
                                  dtDateTo2,
                                  txtItem2                                 
                                  ]"  
                    @setDataSource="onAfterLoad('21')" 
                            
                    />                     
                </v-col>             
            </v-row>         
          </BaseTab>
        </BaseTabs>   
      </v-col>
    </v-row>     
    <confirm-dialog ref="confirmDialog" @onConfirm="OnSearch('btnAgreeCF')"></confirm-dialog>
    <alert-dialog ref="alertDialog"></alert-dialog>
  </v-container>
</template>

<script>

import ConfirmDialog from "@/components/dialog/ConfirmDialog";
import AlertDialog from "@/components/dialog/AlertDialog";

export default {
  layout: "default",
  middleware: "user",
  
  components: {
    ConfirmDialog,
    AlertDialog
  },
  data: () => ({
    width11: 6,
    width12: 6,
    width21: 6,
    width22: 6,
    width31: 6,
    width32: 6,
    isBegin: 1,
    dtMFrom:  "" ,
    dtMTo: "",
    dtDateFrom2:"",
    dtDateTo2:"",
    txtItem2: "",
    dtYFrom:"",
    dtYTo:"",
    dtWFrom:"",
    dtWTo:"",
    dataList: {
      headerGrid01: [],
      headerGrid21:[],
      lstCompany1: [],         
      lstWHGroup: [], 
      lstLine: [],
      lstWareHouse: [],
      lstWHTree: [],
      lstItemGroup: [],
      lstDataType:[{PK: 1, TEXT: 'Machine'}, {PK: 2, TEXT: 'Product'}]        
    },
    isShowMess: "N",
    selectedTab: "1",
    common: {    
      dtDateFrom: ""  ,
      dtDateTo: "",
      lstCompany: "",   
      txtCustomerPK: "" ,
      txtCustomerName: "",
      lstDataType: 1,
      lstWHGroup: ""      ,
      lstLine: "",
      lstWareHouse: "",
      lstWHTree: "",
      lstItemGroup: "",
      txtItem: "",
      chk_lot_no: "N",
      txtLotNo: "",
      lstUseYN: "Y",
      chk_Group_WH: "N",     
    },

    isShowHideLotNo: "N",
    isShowHideCols: "Y",
    lstHeader01:[],
    limitHeight01: 0,
    limitHeight02: 0,
    objClick: "",
    cellDblClickgrdDetail01: {},
    colWidth: 80
  }),
  created() {
    /*TODO: */
   this.BodyInit();
   this.limitHeight();
   //this.initView();
   //this.getWeekDF();
   this.getHeader01();
  },

 watch: {      
  "this.lstWHGroup"(val)
  {
    this.onChangeWHType('A');
  }
   },
 
  mounted() {
    /*TODO: */
    this.dtMFrom = new Date().toISOString().substr(0, 4) + "01" ;
  },
  computed: {
    user() {
      return this.$store.getters["auth/user"];
    },

  },
  methods: {

    async BodyInit() {
            // const promises = [

                this.getCompany();
                this.getWareHouseGroup();
                //this.getReportList(),
                this.getWareHouseTree();
                this.getItemGroup();

            // ];
            // await Promise.all(promises);
            // (this.inputFromDate = this.CurrentDate()),
            // (this.inputToDate = this.CurrentDate());
            // if (this.itemCompany.length > 0) {
            //     this.lstCompany = this.itemCompany[0].PK
            // }
            // if (this.dataList.lstWHGroup.length > 0) {
            //   alert('1');
            //     //this.lstWHGroup = this.itemWHGroup[0].CODE
            //     this.onChangeWHType();
            // }
             this.getWareHouse([
                "",
                this.user.PK,
                "CHECKING_WH",
                this.common.lstWHGroup,
                this.common.lstCompany,
                "",
                this.common.lstUseYN
            ]);
        },

    
    limitHeight() {
      this.limitHeight01 =  this.windowHeight - 250;
      this.limitHeight02 =  this.windowHeight - 250;
    },

    // onShowHideCols() {
    //   this.isShowHideLotNo = !this.isShowHideLotNo;
      

    // },

    onAfterLoad()
    { 
     // alert(this.isShowHideCols + "/" + this.common.chk_Group_WH);
      if (this.isShowHideCols == this.common.chk_Group_WH)
      {

        this.isShowHideCols = (this.isShowHideCols == "Y"? "N":"Y");
        this.$refs.grdDetail31.reRender();
      }  
      else if (this.isShowHideLotNo != this.common.chk_lot_no)
      {
        this.isShowHideLotNo = this.common.chk_lot_no;
        this.$refs.grdDetail31.reRender();
      }
     
      ;
    },


    async getItemGroup() {
            const dso = {
                type: "list",
                selpro: "LG_SEL_5060011_ITEMGROUP",
                para: [this.user.USER_ID] //type array[]
            };
            this.dataList.lstItemGroup = await this._dsoCall(dso, "select", false);
        },

    async getWareHouseGroup() {
            const dso = {
                type: "list",
                selpro: "LG_SEL_5060011_WHTYPE",
                para: [this.user.USER_ID] //type array[]
            };
            this.dataList.lstWHGroup = await this._dsoCall(dso, "select", false);
        },
        async getWareHouse(params) {
            const dso = {
                type: "list",
                selpro: "LG_SEL_5060011_WAREHOUSE",
                para: params //type array[]
            };
            this.dataList.lstWareHouse = await this._dsoCall(dso, "select", false);
        },

        onChangeWHType(event) {
            this.getWareHouse([
                "",
                this.user.PK,
                "CHECKING_WH",
                this.common.lstWHGroup,
                this.common.lstCompany,
                "",
                this.common.lstUseYN
            ]);
        },
        async getWareHouseTree() {
            const dso = {
                type: "list",
                selpro: "LG_SEL_5060011_WHTREE",
                para: [this.user.USER_ID] //type array[]
            };
            this.dataList.lstWHTree = await this._dsoCall(dso, "select", false);
        },
    //==============================================================================
    OnChangeType()
    {
      if (this.isBegin == 0)
      {
        this.$refs.grdDetail31.loadData();
      }
    },

    OnSearch(obj) {            
        if (obj == 1)                             
        {
          this.$refs.grdDetail31.loadData();
          // if (this.isBegin == 1)
          // {
          //   this.isBegin = 0;
          // }       
        }
        else
        if (obj == 2)                             
        {
          this.$refs.grdDetail21.loadData();     
        }
        
    },

    onRowPreparedGrid31(e) {           
      if(e.rowType === "data") {
        if(e.data.ISTOTAL === 1) {
          e.rowElement.style.fontWeight = "bold"
          e.rowElement.style.background = "#FFECD9";
        }
      }
    },
  
    onRowPreparedGrid_ALL(e) {      
      if(e.rowType === "data") {       
        if(e.data.ROW_ORD === 1) {
          e.rowElement.style.fontWeight = "bold"
          e.rowElement.style.background = "#FFFF00";
       
        }
        else if(e.data.ROW_ORD === 3) {
          e.rowElement.style.fontWeight = "bold"
          e.rowElement.style.background = "#FF0000";
        }
        else if(e.data.ROW_ORD === 5) {
          e.rowElement.style.fontWeight = "bold"
          e.rowElement.style.background = "#00FF00";
        }
      }  
    },

    
    processHeader1() {      
                 this.dataList.headerGrid01 = 
                  [{
                      dataField: "SEQ",
                      caption: this.$t("no"),
                      allowEditing: false,                  
                      width: 30
                  },                                     
                  {
                      dataField: "ITEM_CODE",
                      caption: this.$t("item_code"),
                      allowEditing: false,
                      width: 120           
                  }, 
                  {
                      dataField: "ITEM_NAME",
                      caption: this.$t("item_name"),
                      allowEditing: false,
                      width: 250           
                  }, 
                  {
                    caption: this.$t('stock_erp'),
                    alignment: 'center',
                    columns: [
                      {
                        caption: this.lstHeader01[0]["COL01"], alignment: 'center', visible: this.lstHeader01[1]["COL01"] == 'Y',
                        columns: [
                          {dataField: 'IN_COL01', caption: this.$t('in'), allowEditing: false, formatFloat: 2, width: this.colWidth},
                          {dataField: 'OUT_COL01', caption: this.$t('out'), allowEditing: false, formatFloat: 2, width: this.colWidth},
                        ]
                      },
                      {
                        caption: this.lstHeader01[0]["COL02"], alignment: 'center', visible: this.lstHeader01[1]["COL02"] == 'Y',
                        columns: [
                          {dataField: 'IN_COL02', caption: this.$t('in'), allowEditing: false, formatFloat: 2, width: this.colWidth},
                          {dataField: 'OUT_COL02', caption: this.$t('out'), allowEditing: false, formatFloat: 2, width: this.colWidth},
                        ]
                      },
                      {
                        caption: this.lstHeader01[0]["COL03"], alignment: 'center', visible: this.lstHeader01[1]["COL03"] == 'Y',
                        columns: [
                          {dataField: 'IN_COL03', caption: this.$t('in'), allowEditing: false, formatFloat: 2, width: this.colWidth},
                          {dataField: 'OUT_COL03', caption: this.$t('out'), allowEditing: false, formatFloat: 2, width: this.colWidth},
                        ]
                      },
                      {
                        caption: this.lstHeader01[0]["COL04"], alignment: 'center', visible: this.lstHeader01[1]["COL04"] == 'Y',
                        columns: [
                          {dataField: 'IN_COL04', caption: this.$t('in'), allowEditing: false, formatFloat: 2, width: this.colWidth},
                          {dataField: 'OUT_COL04', caption: this.$t('out'), allowEditing: false, formatFloat: 2, width: this.colWidth},
                        ]
                      },
                      {
                        caption: this.lstHeader01[0]["COL05"], alignment: 'center', visible: this.lstHeader01[1]["COL05"] == 'Y',
                        columns: [
                          {dataField: 'IN_COL05', caption: this.$t('in'), allowEditing: false, formatFloat: 2, width: this.colWidth},
                          {dataField: 'OUT_COL05', caption: this.$t('out'), allowEditing: false, formatFloat: 2, width: this.colWidth},
                        ]
                      },
                      {
                        caption: this.lstHeader01[0]["COL06"], alignment: 'center', visible: this.lstHeader01[1]["COL06"] == 'Y',
                        columns: [
                          {dataField: 'IN_COL06', caption: this.$t('in'), allowEditing: false, formatFloat: 2, width: this.colWidth},
                          {dataField: 'OUT_COL06', caption: this.$t('out'), allowEditing: false, formatFloat: 2, width: this.colWidth},
                        ]
                      },
                      {
                        caption: this.lstHeader01[0]["COL07"], alignment: 'center', visible: this.lstHeader01[1]["COL07"] == 'Y',
                        columns: [
                          {dataField: 'IN_COL07', caption: this.$t('in'), allowEditing: false, formatFloat: 2, width: this.colWidth},
                          {dataField: 'OUT_COL07', caption: this.$t('out'), allowEditing: false, formatFloat: 2, width: this.colWidth},
                        ]
                      },
                      {
                        caption: this.lstHeader01[0]["COL08"], alignment: 'center', visible: this.lstHeader01[1]["COL08"] == 'Y',
                        columns: [
                          {dataField: 'IN_COL08', caption: this.$t('in'), allowEditing: false, formatFloat: 2, width: this.colWidth},
                          {dataField: 'OUT_COL08', caption: this.$t('out'), allowEditing: false, formatFloat: 2, width: this.colWidth},
                        ]
                      },
                      {
                        caption: this.lstHeader01[0]["COL09"], alignment: 'center', visible: this.lstHeader01[1]["COL09"] == 'Y',
                        columns: [
                          {dataField: 'IN_COL09', caption: this.$t('in'), allowEditing: false, formatFloat: 2, width: this.colWidth},
                          {dataField: 'OUT_COL09', caption: this.$t('out'), allowEditing: false, formatFloat: 2, width: this.colWidth},
                        ]
                      },
                      {
                        caption: this.lstHeader01[0]["COL10"], alignment: 'center', visible: this.lstHeader01[1]["COL10"] == 'Y',
                        columns: [
                          {dataField: 'IN_COL10', caption: this.$t('in'), allowEditing: false, formatFloat: 2, width: this.colWidth},
                          {dataField: 'OUT_COL10', caption: this.$t('out'), allowEditing: false, formatFloat: 2, width: this.colWidth},
                        ]
                      },
                    ]                           
                  },  
                
                  {
                    caption: this.$t('stock_mes'),
                    alignment: 'center',
                    columns: [
                      {
                        caption: this.lstHeader01[0]["COL01"], alignment: 'center', visible: this.lstHeader01[1]["COL01"] == 'Y',
                        columns: [
                          {dataField: 'IN_COL11', caption: this.$t('in'), allowEditing: false, formatFloat: 2, width: this.colWidth},
                          {dataField: 'OUT_COL11', caption: this.$t('out'), allowEditing: false, formatFloat: 2, width: this.colWidth},
                        ]
                      },
                      {
                        caption: this.lstHeader01[0]["COL02"], alignment: 'center', visible: this.lstHeader01[1]["COL02"] == 'Y',
                        columns: [
                          {dataField: 'IN_COL12', caption: this.$t('in'), allowEditing: false, formatFloat: 2, width: this.colWidth},
                          {dataField: 'OUT_COL12', caption: this.$t('out'), allowEditing: false, formatFloat: 2, width: this.colWidth},
                        ]
                      },
                      {
                        caption: this.lstHeader01[0]["COL03"], alignment: 'center', visible: this.lstHeader01[1]["COL03"] == 'Y',
                        columns: [
                          {dataField: 'IN_COL13', caption: this.$t('in'), allowEditing: false, formatFloat: 2, width: this.colWidth},
                          {dataField: 'OUT_COL13', caption: this.$t('out'), allowEditing: false, formatFloat: 2, width: this.colWidth},
                        ]
                      },
                      {
                        caption: this.lstHeader01[0]["COL04"], alignment: 'center', visible: this.lstHeader01[1]["COL04"] == 'Y',
                        columns: [
                          {dataField: 'IN_COL14', caption: this.$t('in'), allowEditing: false, formatFloat: 2, width: this.colWidth},
                          {dataField: 'OUT_COL14', caption: this.$t('out'), allowEditing: false, formatFloat: 2, width: this.colWidth},
                        ]
                      },
                      {
                        caption: this.lstHeader01[0]["COL05"], alignment: 'center', visible: this.lstHeader01[1]["COL05"] == 'Y',
                        columns: [
                          {dataField: 'IN_COL15', caption: this.$t('in'), allowEditing: false, formatFloat: 2, width: this.colWidth},
                          {dataField: 'OUT_COL15', caption: this.$t('out'), allowEditing: false, formatFloat: 2, width: this.colWidth},
                        ]
                      },
                      {
                        caption: this.lstHeader01[0]["COL06"], alignment: 'center', visible: this.lstHeader01[1]["COL06"] == 'Y',
                        columns: [
                          {dataField: 'IN_COL16', caption: this.$t('in'), allowEditing: false, formatFloat: 2, width: this.colWidth},
                          {dataField: 'OUT_COL16', caption: this.$t('out'), allowEditing: false, formatFloat: 2, width: this.colWidth},
                        ]
                      },
                      {
                        caption: this.lstHeader01[0]["COL07"], alignment: 'center', visible: this.lstHeader01[1]["COL07"] == 'Y',
                        columns: [
                          {dataField: 'IN_COL17', caption: this.$t('in'), allowEditing: false, formatFloat: 2, width: this.colWidth},
                          {dataField: 'OUT_COL17', caption: this.$t('out'), allowEditing: false, formatFloat: 2, width: this.colWidth},
                        ]
                      },
                      {
                        caption: this.lstHeader01[0]["COL08"], alignment: 'center', visible: this.lstHeader01[1]["COL08"] == 'Y',
                        columns: [
                          {dataField: 'IN_COL18', caption: this.$t('in'), allowEditing: false, formatFloat: 2, width: this.colWidth},
                          {dataField: 'OUT_COL18', caption: this.$t('out'), allowEditing: false, formatFloat: 2, width: this.colWidth},
                        ]
                      },
                      {
                        caption: this.lstHeader01[0]["COL09"], alignment: 'center', visible: this.lstHeader01[1]["COL09"] == 'Y',
                        columns: [
                          {dataField: 'IN_COL19', caption: this.$t('in'), allowEditing: false, formatFloat: 2, width: this.colWidth},
                          {dataField: 'OUT_COL19', caption: this.$t('out'), allowEditing: false, formatFloat: 2, width: this.colWidth},
                        ]
                      },
                      {
                        caption: this.lstHeader01[0]["COL10"], alignment: 'center', visible: this.lstHeader01[1]["COL10"] == 'Y',
                        columns: [
                          {dataField: 'IN_COL20', caption: this.$t('in'), allowEditing: false, formatFloat: 2, width: this.colWidth},
                          {dataField: 'OUT_COL20', caption: this.$t('out'), allowEditing: false, formatFloat: 2, width: this.colWidth},
                        ]
                      },
                    ]                           
                  },
                  {
                    caption: this.$t('balance_erp_mes'),
                    alignment: 'center',
                    columns: [
                      {
                        caption: this.lstHeader01[0]["COL01"], alignment: 'center', visible: this.lstHeader01[1]["COL01"] == 'Y',
                        columns: [
                          {dataField: 'IN_COL21', caption: this.$t('in'), allowEditing: false, formatFloat: 2, width: this.colWidth},
                          {dataField: 'OUT_COL21', caption: this.$t('out'), allowEditing: false, formatFloat: 2, width: this.colWidth},
                        ]
                      },
                      {
                        caption: this.lstHeader01[0]["COL02"], alignment: 'center', visible: this.lstHeader01[1]["COL02"] == 'Y',
                        columns: [
                          {dataField: 'IN_COL22', caption: this.$t('in'), allowEditing: false, formatFloat: 2, width: this.colWidth},
                          {dataField: 'OUT_COL22', caption: this.$t('out'), allowEditing: false, formatFloat: 2, width: this.colWidth},
                        ]
                      },
                      {
                        caption: this.lstHeader01[0]["COL03"], alignment: 'center', visible: this.lstHeader01[1]["COL03"] == 'Y',
                        columns: [
                          {dataField: 'IN_COL23', caption: this.$t('in'), allowEditing: false, formatFloat: 2, width: this.colWidth},
                          {dataField: 'OUT_COL23', caption: this.$t('out'), allowEditing: false, formatFloat: 2, width: this.colWidth},
                        ]
                      },
                      {
                        caption: this.lstHeader01[0]["COL04"], alignment: 'center', visible: this.lstHeader01[1]["COL04"] == 'Y',
                        columns: [
                          {dataField: 'IN_COL24', caption: this.$t('in'), allowEditing: false, formatFloat: 2, width: this.colWidth},
                          {dataField: 'OUT_COL24', caption: this.$t('out'), allowEditing: false, formatFloat: 2, width: this.colWidth},
                        ]
                      },
                      {
                        caption: this.lstHeader01[0]["COL05"], alignment: 'center', visible: this.lstHeader01[1]["COL05"] == 'Y',
                        columns: [
                          {dataField: 'IN_COL25', caption: this.$t('in'), allowEditing: false, formatFloat: 2, width: this.colWidth},
                          {dataField: 'OUT_COL25', caption: this.$t('out'), allowEditing: false, formatFloat: 2, width: this.colWidth},
                        ]
                      },
                      {
                        caption: this.lstHeader01[0]["COL06"], alignment: 'center', visible: this.lstHeader01[1]["COL06"] == 'Y',
                        columns: [
                          {dataField: 'IN_COL26', caption: this.$t('in'), allowEditing: false, formatFloat: 2, width: this.colWidth},
                          {dataField: 'OUT_COL26', caption: this.$t('out'), allowEditing: false, formatFloat: 2, width: this.colWidth},
                        ]
                      },
                      {
                        caption: this.lstHeader01[0]["COL07"], alignment: 'center', visible: this.lstHeader01[1]["COL07"] == 'Y',
                        columns: [
                          {dataField: 'IN_COL27', caption: this.$t('in'), allowEditing: false, formatFloat: 2, width: this.colWidth},
                          {dataField: 'OUT_COL27', caption: this.$t('out'), allowEditing: false, formatFloat: 2, width: this.colWidth},
                        ]
                      },
                      {
                        caption: this.lstHeader01[0]["COL08"], alignment: 'center', visible: this.lstHeader01[1]["COL08"] == 'Y',
                        columns: [
                          {dataField: 'IN_COL28', caption: this.$t('in'), allowEditing: false, formatFloat: 2, width: this.colWidth},
                          {dataField: 'OUT_COL28', caption: this.$t('out'), allowEditing: false, formatFloat: 2, width: this.colWidth},
                        ]
                      },
                      {
                        caption: this.lstHeader01[0]["COL09"], alignment: 'center', visible: this.lstHeader01[1]["COL09"] == 'Y',
                        columns: [
                          {dataField: 'IN_COL29', caption: this.$t('in'), allowEditing: false, formatFloat: 2, width: this.colWidth},
                          {dataField: 'OUT_COL29', caption: this.$t('out'), allowEditing: false, formatFloat: 2, width: this.colWidth},
                        ]
                      },
                      {
                        caption: this.lstHeader01[0]["COL10"], alignment: 'center', visible: this.lstHeader01[1]["COL10"] == 'Y',
                        columns: [
                          {dataField: 'IN_COL30', caption: this.$t('in'), allowEditing: false, formatFloat: 2, width: this.colWidth},
                          {dataField: 'OUT_COL30', caption: this.$t('out'), allowEditing: false, formatFloat: 2, width: this.colWidth},
                        ]
                      },
                    ]                           
                  }
                   
                ];            
              this.dataList.headerGrid01.push({dataField: "ZZZZ", caption: "-", allowEditing: false}); 
              console.log(this.dataList.headerGrid01, 'test');
              this.dataList.headerGrid21 = [...this.dataList.headerGrid01];
              this.$refs.grdDetail21.reRender();  
              
      },   
    processHeader2() {      
                 this.dataList.headerGrid02 = 
                  [{
                      dataField: "SEQ",
                      caption: this.$t("no"),
                      allowEditing: false,                  
                      width: 30
                  },                    
                  {
                    dataField: "PARTNER_NAME",
                    caption: this.$t("customer"),
                    allowEditing: false,
                    width: 120          
                  },
                  {
                      dataField: "ITEM_NAME",
                      caption: this.$t("item_name"),
                      allowEditing: false,
                      width: 310           
                  },               
                ];
                let fieldCaption = "";
                let fieldName = "";
                let fieldWidth = 90;                
                let next = 0;
                let i = 1;
                while (next == 0)
                {
                  try
                  {
                    fieldName = "COL" + i.toString().padStart(2, '0');                    
                    fieldCaption = this.lstHeader02[0][fieldName];    

                    if (this._hasValue(fieldCaption))
                    {
                      this.dataList.headerGrid02.push(this.pushColumn(fieldName, fieldCaption, fieldWidth, 2));
                    }
                    else
                    {
                      next = 1;
                    }
                    i = i + 1;
                  }
                  catch
                  {
                    next = 1;
                  }
                }
              this.dataList.headerGrid02.push({dataField: "ZZZZ", caption: "-", allowEditing: false});                                          
              this.dataList.headerGrid21 = [...this.dataList.headerGrid02];
              this.$refs.grdDetail21.reRender();    
              this.$refs.grdDetail21.loadData(); 

      },   
    pushColumn(fieldName, fieldCaption,fieldWidth, isNumber) {
                let col;
                if (isNumber === 0)
                {
                  col = {
                        dataField: fieldName,
                        caption: fieldCaption,
                        allowEditing: false,
                        width: fieldWidth,               
                    };
                }
                else
                {
                  col = {
                        dataField: fieldName,
                        caption: fieldCaption,
                        allowEditing: false,
                        width: fieldWidth, 
                        dataType: 'number',
                        formatFloat: isNumber,                     
                    }; 
                }
                return col;
            },   
    initView() {
                this.dataList.headerGrid01 = 
                [{
                     dataField: "SEQ",
                    caption: this.$t("no"),
                    allowEditing: false,                  
                    width: 30
                 },                    
                 {
                    dataField: "PARTNER_NAME",
                    caption: this.$t("customer"),
                    allowEditing: false,
                    width: this.col02Width           
                 },
                 {
                    dataField: "ITEM_NAME",
                    caption: this.$t("item_name"),
                    allowEditing: false,
                    width: this.col02Width           
                 },
                 {
                    dataField: "ZZZZ",
                    caption: "-",
                    allowEditing: false            
                 }
               ];
               //this.dataList.headerGrid21 = [...this.dataList.headerGrid01];               
               this.dataList.headerGrid21 = [...this.dataList.headerGrid01];              
            },

    /*NOTE: */
    async getCompany() {
      const dso = {
                type: "list",
                selpro: "sys_sel_list_company",
                para: [this.user.PK] //type array[]
            };
      this.dataList.lstCompany1 = await this._dsoCall(dso, "select", false);
      if (this.dataList.lstCompany1.length > 0) {
        this.common.lstCompany = this.dataList.lstCompany1[0]["PK"];        
      }     
    },
    /*NOTE: */
    async GSF20_LG_SEL_WORK_PROCESS_01() {
      const dso = {
        type: "list",
        selpro: "GSF20_LG_SEL_WORK_PROCESS_01",
        para: null,
      };
      this.dataList.lstWHGroup = await this._dsoCall(dso, "select", false);
      //this.dataList.lstWHGroup.unshift({PK: "", TEXT: ""});
      //this.common.lstWHGroup = "";
      //this.getLine();
      // if (this.dataList.lstWHGroup.length > 0) {
      //   this.common.lstCompany = this.dataList.lstCompany1[0]["PK"];        
      // }     
    },
    /*NOTE: */
    async getHeader01() {

        const  dso = {
          type: "process",
          updpro: "LG_PRO_5060110_02_1",
          para: [this.dtDateFrom]
        };
        this.lstHeader01 = await this._dsoCall(dso, "process", false);     
        if (this.lstHeader01.length > 0)
        {
          this.processHeader1();
        }     
    },
  }
};
</script>

<style>
.btn {
  min-width: 100px;
  min-height: 30px;
  max-width: 100px;
  max-height: 30px;
}
</style>
