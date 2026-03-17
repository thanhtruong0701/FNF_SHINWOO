<template>
  <v-container fluid class="px-2 pt-0" v-resize="onResize">
    <BaseTabs>        
      <BaseTab :name="$t('process_virtual_barcode')" eager>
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
            <v-col md="1" class="pt-0">
              <BaseCheckbox :label="$t('show_lot_no')" true-value="Y" false-value="N" v-model="common.chk_lot_no" /> 
            </v-col>  
            <v-col cols="1" class="pt-0">
              <BaseInput
                  v-model="common.txtLotNo"
                  :label="$t('lot_no')"
                  :disabled="common.chk_lot_no =='N'"
                />                    
            </v-col> 
            <v-col cols="4" class="pt-0">
              <v-row justify="end" class="mr-1">
                <BaseButton icon_type="search" :btn_text="$t('search')" :disabled="isProcessing" @onclick="OnSearch(3)"/>
                <BaseButton icon_type="process" :btn_text="$t('process_ending')" :disabled="isProcessing" @onclick="onClickButton('btnProcess01')"/>
                <BaseButton icon_type="process" :btn_text="$t('process_in_out')" :disabled="isProcessing" @onclick="onClickButton('btnProcess02')"/>
              </v-row>
            </v-col>
          
          </v-row>
        </v-card>    
        <v-row align="center" justify="space-between" class="pa-1">
          <v-col cols="12" class="pa-1">
            <DataGridView ref="grdDetail11" 
              column-resizing-mode="widget" 
              :auto_load="false" select_mode="MultipleHideBox" 
              :max_height="this.windowHeight * 0.70" 
            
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
              sel_procedure="LG_SEL_MEPD120_01_1_NOCHACHE" 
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
      <BaseTab :name="$t('checking_virtual_barcode')" eager>
        <v-card class="pa-2 pt-0">
          <v-row align="center" justify="space-between" class="pt-2">
            <v-col md="2" class="pt-0">
              <BaseSelect
                :label="$t('company')"
                v-model="common.lstCompany2"
                :lstData="dataList.lstCompany1"
                item-text="TEXT"
                item-value="PK"                   
              />                
            </v-col>  
            <v-col cols="2" class="pt-0">              
                  <BaseDatePicker v-model="common.dtDateFrom2" start :label="$t('proce_to_date_from')"></BaseDatePicker>                                        
            </v-col>
            <v-col cols="2" class="pt-0">
              <BaseDatePicker v-model="common.dtDateTo2" default :label="$t('process_to_date_to')"></BaseDatePicker> 
            </v-col>
            <v-col md="2" class="pt-0">
                <BaseSelect :label="$t('warehouse')" v-model="common.lstWareHouse2" :lstData="dataList.lstWareHouse2" item-text="WH_NAME" item-value="PK" :text_all="$t('all')" />
            </v-col>
             <v-col cols="4" class="pt-0">
              <v-row justify="end" class="mr-1">
                <BaseButton icon_type="search" :btn_text="$t('search')" :disabled="isProcessing" @onclick="OnSearch2()"/>   
                <BaseButton icon_type="delete" :btn_text="$t('delete_virtual_bc')" :disabled="isProcessing" @onclick="onClickButton('btnDelete')"/>                    
              </v-row>
            </v-col>
          
          </v-row>

        </v-card>    
        <v-row align="center" justify="space-between" class="pa-1">
          <v-col cols="12" class="pa-1">
            <DataGridView ref="grdDetail21" 
              column-resizing-mode="widget" 
              :auto_load="false" select_mode="Multiple" 
              :max_height="this.windowHeight * 0.3" 
              @cellClick="onCellClickGrdSearch"
              :header="[                                    
                  {dataField: 'SEQ', width: 50,caption: this.$t('seq_no'),allowEditing: false },
                  {dataField: 'WH_NAME', width: 180,caption: this.$t('wh_name'),allowEditing: false},                  
                  {dataField: 'STOCK_DATE_FROM', width: 80,caption: this.$t('stock_date_from'),allowEditing: false, dataType: 'date'},
                  {dataField: 'STOCK_DATE_TO', width: 80,caption: this.$t('stock_date_to'),allowEditing: false, dataType: 'date'},                                    
                  {dataField: 'PROCESS_TYPE', width: 80,caption: this.$t('process_type'),allowEditing: false, dataType: 'date'},                                    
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
                  {dataField: 'CRT_BY', width: 180,caption: this.$t('crt_by'),allowEditing: false},    
                ]"
              sel_procedure="LG_SEL_MEPD120_02_1_NOCHACHE" 
              upd_procedure="LG_UPD_MEPD120_02_1"
              :filter_paras="[
                            common.lstCompany2,     
                            common.dtDateFrom2,
                            common.dtDateTo2,                                                                                                              
                            common.lstWareHouse2,                     
                            common.lstProcessType
                            ]" 
              :update_paras="['PK']" 

              @setDataSource="onAfterLoad21" 
              />                     
          </v-col>
        </v-row>
        <v-row align="center" justify="space-between" class="pa-1">
          <v-col cols="12" class="pa-1">
            <DataGridView ref="grdDetail22" 
              column-resizing-mode="widget" 
              :auto_load="false" select_mode="MultipleHideBox" 
              :max_height="this.windowHeight * 0.45" 
            
              :header="[                                    
                  {dataField: 'SEQ', width: 50,caption: this.$t('seq_no'),allowEditing: false },
                  {dataField: 'ITEM_CODE', width: 100,caption: this.$t('item_code'),allowEditing: false},
                  {dataField: 'ITEM_NAME', width: 180,caption: this.$t('item_name'),allowEditing: false},
                  {dataField: 'LOT_NO', width: 120,caption: this.$t('lot_no'),allowEditing: false},   
                 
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
                   {caption: $t('list_virtual_bc'),alignment: 'center',
                      columns: [                        
                        {dataField: 'IN_ITEM_BC', width: 100,caption: this.$t('in_item_bc'),allowEditing: false},
                        {dataField: 'OUT_ITEM_BC', width: 100,caption: this.$t('out_item_bc'),allowEditing: false},
                        {dataField: 'END_ITEM_BC', width: 100,caption: this.$t('end_item_bc'),allowEditing: false},                                                  
                      ],
                  },        
                  {dataField: 'CRT_BY', width: 180,caption: this.$t('crt_by'),allowEditing: false},    
                ]"
              sel_procedure="LG_SEL_MEPD120_02_2_NOCHACHE" 
              :filter_paras="[
                            common.P_TLG_STOCK_BC_VIRTUAL_M_PK                          
                            ]"  
             
              />                     
          </v-col>
        </v-row>
      </BaseTab>
    </BaseTabs>       
    <confirm-dialog ref="confirmDialog" @onConfirm="onClickButton('btnAgreeCF')"></confirm-dialog>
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

    dataList: {
     
      lstCompany1: [],         
      lstWHGroup: [], 
      lstLine: [],
      lstWareHouse: [],
      lstWHTree: [],
      lstItemGroup: [],      
      lstWareHouse2: [],       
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

      dtDateFrom2: ""  ,
      dtDateTo2: "",
      lstCompany2: "",   
      lstWareHouse2: "",
      lstProcessType: "",
      P_TLG_STOCK_BC_VIRTUAL_M_PK: ""
    },

    isShowHideLotNo: "N",
    isShowHideCols: "Y",
    lstHeader01:[],
    limitHeight01: 0,
    limitHeight02: 0,
    objClick: "",
    cellDblClickgrdDetail01: {},

    isRefresh: 0
  }),
  created() {
    /*TODO: */
   this.BodyInit();
   this.limitHeight();
   //this.initView();
   //this.getWeekDF();
  },

 watch: {      
  "this.lstWHGroup"(val)
  {
    this.onChangeWHType('A');
  }
   },
 
  mounted() {
    /*TODO: */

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
        this.$refs.grdDetail11.reRender();
      }  
      else if (this.isShowHideLotNo != this.common.chk_lot_no)
      {
        this.isShowHideLotNo = this.common.chk_lot_no;
        this.$refs.grdDetail11.reRender();
      }
     
      ;
    },
    onAfterLoad21()
    { 
      this.isRefresh = 0;
      this.$refs.grdDetail22.Clear();  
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
        this.$refs.grdDetail11.loadData();
      }
    },

    OnSearch(obj) {            
        //this.getHeader01(obj);                              
        this.$refs.grdDetail11.loadData();
        if (this.isBegin == 1)
        {
          this.isBegin = 0;
        }
       
    },
    OnSearch2() {            
        //this.getHeader01(obj);                              
        this.$refs.grdDetail21.loadData();             
    },

    onCellClickGrdSearch(_event){
      if(_event.data){
        let oldPK = this.common.P_TLG_STOCK_BC_VIRTUAL_M_PK;
       // let newPK = _event.data.PK;
             
      
        if (oldPK != _event.data.PK || this.isRefresh == 0)
        {
          this.isRefresh = 1;
          this.common.P_TLG_STOCK_BC_VIRTUAL_M_PK = _event.data.PK;
          this.$refs.grdDetail22.loadData();      
        }
      }
    },

    async OnProcess(obj) {
        const dso = {
          type: "process",
          updpro: "LG_PRO_MEPD120_01_1",
          para: [this.common.lstCompany,     
                        this.common.dtDateFrom,
                        this.common.dtDateTo,                                                                                     
                        this.common.lstWareHouse,
                        obj
                ]
        };
        const result = await this._dsoCall(dso, "process", false);
        
        if (result)  
        {
          var color_msg = result[0].STATUS == 'E' ? "warning" : "success";
          this.showNotification(color_msg, this.$t(result[0].RTNMESS) , "", 5000); 
          this.OnSearch(3);
        }
      },

    async OnDelete(obj) {
        const dso = {
          type: "process",
          updpro: "LG_PRO_MEPD120_01_1",
          para: [this.common.lstCompany,     
                        this.common.dtDateFrom,
                        this.common.dtDateTo,                                                                                     
                        this.common.lstWareHouse,
                        obj
                ]
        };
        const result = await this._dsoCall(dso, "process", false);
        
        if (result)  
        {
          this.$refs.grdDetail22.Clear();      
          var color_msg = result[0].STATUS == 'E' ? "warning" : "success";
          this.showNotification(color_msg, this.$t(result[0].RTNMESS) , "", 5000); 
          
        }
      },

    onClickButton(obj) {
      switch (obj) {         
        case "btnProcess01":  
            this.objClick = "btnProcess01";
            this.$refs.confirmDialog.showConfirm(this.$t("do_you_want_make_process_ending"));
          break;    
        case "btnProcess02":
            this.objClick = "btnProcess02";
            this.$refs.confirmDialog.showConfirm(this.$t("do_you_want_make_process_in_out"));         
          break;     
        case "btnDelete":         
            this.objClick = "btnDelete";
            this.$refs.confirmDialog.showConfirm(this.$t("do_you_want_delete_data"));  
          break;
       
        case "btnAgreeCF":    
          switch (this.objClick){            
            case "btnDelete":
              this.$refs.grdDetail21.deleteRows();
              this.$refs.grdDetail21.saveData();
            break;
            case "btnProcess01":
              this.OnProcess("END");
            break; 
            case "btnProcess02":
              this.OnProcess("IN_OUT");
            break;             
          } 
          
          break;        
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
