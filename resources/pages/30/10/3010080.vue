<template>
  <v-container fluid class="px-0 pt-0" v-resize="onResize">
    <v-row no-gutters>
      <v-col cols="12" class="pa-1">       
        <v-row no-gutters>
          <v-col cols="12">
            <v-card class="pa-2 pt-0" v-show="selectedTab === '1'">
              <v-row align="center" justify="space-between">               
                  <v-col md="1" class="pt-0">
                    <date-control type='years' @returnValue="selectedYear = $event"  >
                    </date-control>
                  </v-col>                    
                 <v-col md="1" class="pt-0">
                   <date-picker
                    :label="$t('from_date')"
                    @returnValue="modelSearch.P_FROM_DT = $event"
                    :inputValue="modelSearch.P_FROM_DT"
                    ></date-picker>
                 </v-col>
                 <v-col md="1" class="pt-0">
                  <date-picker
                    :label="$t('to_date')"
                    @returnValue="modelSearch.P_TO_DT = $event"
                    :inputValue="modelSearch.P_TO_DT"
                  ></date-picker>        
                </v-col>   
                <v-col md="2" class="pt-0"> 
                  <v-text-field
                    persistent-hint
                    hide-details
                    dense
                    clearable
                    :label="$t('rfg_no')"
                    v-model="modelSearch.P_RFG_NO_SEARCH"          
                    :disabled="isProcessing"
                    class="pr-2"
                  />
                </v-col>
                <v-col md="2" class="pt-0">   
                  <v-text-field
                    persistent-hint
                    hide-details
                    dense
                    clearable
                    :label="$t('item')"
                    v-model="modelSearch.P_ITEM_SEARCH"          
                    :disabled="isProcessing"
                    class="pr-2"
                  />
                </v-col>
                <v-col md="2" class="pt-0">   
                  <v-select
                    persistent-hint
                    hide-details
                    dense
                    v-model="modelSearch.P_STATUS"
                    :items="dataList.lstStatus2"
                    item-text="NAME"
                    item-value="CODE"
                    :label="$t('status')"
                    :disabled="isProcessing"
                    class="pr-2"
                  />
                </v-col>
               
                <v-col md="2" class="pt-0">  
                  <v-btn
                      icon
                      tile
                      dark
                      :color="currentTheme"
                      :disabled="isProcessing"
                      @click="onSearchGrid"
                    >
                      <v-icon>mdi-magnify</v-icon>
                  </v-btn>                      
                  <v-tooltip bottom>
                    <template v-slot:activator="{ on }">
                      <v-btn
                        icon
                        tile
                        :color="currentTheme"
                        :disabled="isProcessing"
                        @click="onClickButton('btnAddNew1')"
                        v-on="on"
                      >
                        <v-icon>mdi-plus-box</v-icon>
                      </v-btn>
                    </template>
                    <span>{{ $t("btn_new") }}</span>
                  </v-tooltip> 
                  <v-tooltip bottom>
                    <template v-slot:activator="{ on }">
                      <v-btn
                        icon
                        tile
                        :color="currentTheme"
                        v-show="false"
                        :disabled="isProcessing"
                        @click="onClickButton('btnAddNew2')"
                        v-on="on"
                      >
                        <v-icon>mdi-plus-box</v-icon>
                      </v-btn>
                    </template>
                    <span>{{ $t("btn_new_free_item") }}</span>
                  </v-tooltip>                                                   
                  <v-tooltip bottom>
                    <template v-slot:activator="{ on }">
                      <v-btn
                        icon
                        tile
                        :color="currentTheme"
                        :disabled="isProcessing"
                        @click="onClickButton('btnDelete')"
                        v-on="on"
                      >
                        <v-icon>mdi-delete</v-icon>
                      </v-btn>
                    </template>
                    <span>{{ $t("delete") }}</span>
                  </v-tooltip>                
                  <v-tooltip bottom>
                    <template v-slot:activator="{ on }">
                      <v-btn
                        icon
                        tile
                        v-show="gw_btnSave.visibled"
                        color="success"
                        :disabled="gw_btnSave.disabled"
                        @click="onClickButton('btnSave')"
                        v-on="on"
                      >
                        <v-icon>mdi-content-save</v-icon>
                      </v-btn>
                    </template>
                    <span>{{ $t("save") }}</span>
                  </v-tooltip>
                  
                  <v-btn
                    icon
                    tile
                    color="success"
                    @click="onReport"
                    :title="$t('btnexcel')"          
                  >
                    <v-icon>mdi-file-excel</v-icon>
                  </v-btn>

                </v-col>
              </v-row>       
              <v-row align="center" justify="space-between" class="pa-0">
                <v-col cols="12" class="pt-0">
                  <DataGridView
                    column-resizing-mode="widget"
                    ref="grdDetail"                                                      
                    sel_procedure="lg_sel_3010080_1"
                    upd_procedure="lg_upd_3010080_1"
                    select_mode="MultipleHideBox"
                    :auto_load="false"
                    :max_height="heightGrid_detail"
                    :filter_paras="[this.selectedYear, this.modelSearch.P_FROM_DT,this.modelSearch.P_TO_DT, this.modelSearch.P_RFG_NO_SEARCH, this.modelSearch.P_ITEM_SEARCH, this.modelSearch.P_STATUS]"
                    @cellDblClick="onCellDbClick"
                    :update_paras="[
                          'YYYY',
                          'SEQ',
                          'RFQ_NO',
                          'BUYER_NAME',
                          'RFQ_STATUS',
                          'CUST_GROUP_NM',
                          'CUSTOMER_NAME',
                          'FINAL_CUST_NAME',
                          'RELEVANT_NO',
                          'DRAWING_NO',
                          'PARTNER_ITEM_CODE',
                          'ITEM_NAME',
                          'PRODUCT_IMG',
                          'ANN_EST_QTY',
                          'RFQ_WEIGHT',
                          'RFQ_WIDTH',
                          'RFQ_LENGTH',
                          'RFQ_HEIGHT',
                          'RAW_MAT_DRAW',
                          'RAW_MAT_QUATATION',
                          'AVG_EX_RATE',
                          'PURCHASE_PRICE',
                          'CCY',
                          'INCOTERMS_NM',
                          'RFQ_1ST',
                          'RFQ_2ND',
                          'RFQ_3RD',
                          'RFQ_4TH',
                          'RAW_MAT_LST',
                          'PRODUCT_COST_LST',
                          'MOLD_DEPRE_LST',
                          'RFQ_RECEIPT_DT',
                          'RFQ_REQUEST_DT',
                          'RFQ_SUBMISSION_DT',
                          'SUBMISSION_MONTH',
                          'CHARGER_NM',
                          'ATTACH_FILE',
                          'REQ_FEEDBACK',
                          'RFQ_REPLY_DT',
                          'CUST_GROUP',
                          'INCOTERMS',
                          'TLG_IT_ITEM_PK',
                          //'PRODUCT_IMG_PK',
                          //'FILE_PK',
                          'PK'                          
                    ]"

                  :header="[
                  {
                    dataField: 'YYYY',
                    caption: this.$t('year'),          
                    allowEditing: true,
                    lookup: { dataSource: this.dataList.lstYear, displayExpr:'NAME', valueExpr: 'CODE' }
                  },
                  {
                    dataField: 'SEQ',
                    caption: this.$t('wontae_rfq_no'),          
                    allowEditing: false
                  },
                  {
                    dataField: 'RFQ_NO',
                    caption: this.$t('customer_rfq_no'),          
                    allowEditing: true
                  },   
                  {
                    dataField: 'BUYER_NAME',
                    caption: this.$t('buyer_name'),          
                    allowEditing: true
                  },   
                  {
                    dataField: 'RFQ_STATUS',
                    caption: this.$t('status'),          
                    allowEditing: true,
                    lookup: { dataSource: this.dataList.lstStatus, displayExpr:'NAME', valueExpr: 'CODE' }
                  },   
                  {
                    dataField: 'CUST_GROUP_NM',
                    caption: this.$t('cust_group'),          
                    allowEditing: false
                    //lookup: { dataSource: this.dataList.lstCustGroup, displayExpr:'NAME', valueExpr: 'CODE' }          
                  }, 
                  {
                    dataField: 'CUSTOMER_NAME',
                    caption: this.$t('customer'),          
                    allowEditing: true
                  }, 
                  {
                    dataField: 'FINAL_CUST_NAME',
                    caption: this.$t('final_customer_name'),          
                    allowEditing: true
                  }, 
                  {
                    dataField: 'RELEVANT_NO',
                    caption: this.$t('relevant_rfq_no'),          
                    allowEditing: true
                  }, 
                  {
                    dataField: 'DRAWING_NO',
                    caption: this.$t('drawing_no.'),          
                    allowEditing: true
                  }, 
                  {
                    dataField: 'PARTNER_ITEM_CODE',
                    caption: this.$t('part_id'),          
                    allowEditing: true
                  },   
                  {
                    dataField: 'ITEM_NAME',
                    caption: this.$t('item_name'),          
                    allowEditing: true
                  },   
                  {
                    dataField: 'PRODUCT_IMG',
                    caption: this.$t('product_image'),          
                    allowEditing: false,
                    dataType:'image'
                  },   
                  {
                    dataField: 'ANN_EST_QTY',
                    caption: this.$t('qty_year'),          
                    allowEditing: true,
                    formatFloat:'0'
                  },   
                  {
                    dataField: 'RFQ_WEIGHT',
                    caption: this.$t('weight'),          
                    allowEditing: true,
                    formatFloat:'0'
                  },   
                  {
                    dataField: 'RFQ_WIDTH',
                    caption: this.$t('width'),          
                    allowEditing: true,
                    formatFloat:'0'
                  }, 
                  {
                    dataField: 'RFQ_LENGTH',
                    caption: this.$t('length'),          
                    allowEditing: true,
                    formatFloat:'0'
                  }, 
                  {
                    dataField: 'RFQ_HEIGHT',
                    caption: this.$t('height'),          
                    allowEditing: true,
                    formatFloat:'0'
                  }, 
                  {
                    dataField: 'RAW_MAT_DRAW',
                    caption: this.$t('raw_material_on_drawing'),          
                    allowEditing: true
                  }, 
                  {
                    dataField: 'RAW_MAT_QUATATION',
                    caption: this.$t('raw_material_on_quotation'),          
                    allowEditing: true
                  }, 
                  {
                    dataField: 'AVG_EX_RATE',
                    caption: this.$t('ex-rate_quotation'),          
                    allowEditing: true,
                    formatFloat:'2'
                  }, 
                  {
                    dataField: 'PURCHASE_PRICE',
                    caption: this.$t('raw_mat_price_quotarion'),          
                    allowEditing: true                    
                  },  
                  {
                    dataField: 'CCY',
                    caption: this.$t('ccy'),          
                    allowEditing: true,
                    lookup: { dataSource: this.dataList.lstCCY, displayExpr:'NAME', valueExpr: 'CODE' } 
                  },  
                  {
                    dataField: 'INCOTERMS_NM',
                    caption: this.$t('incoterms'),          
                    allowEditing: true,
                    //lookup: { dataSource: this.dataList.lstPriceType, displayExpr:'NAME', valueExpr: 'CODE' }
                  },  
                  {
                    dataField: 'RFQ_1ST',
                    caption: this.$t('1st'),          
                    allowEditing: true,
                    
                  },  
                  {
                    dataField: 'RFQ_2ND',
                    caption: this.$t('2nd'),          
                    allowEditing: true,
                   
                  },  
                  {
                    dataField: 'RFQ_3RD',
                    caption: this.$t('3rd'),          
                    allowEditing: true,
                   
                  },  
                  {
                    dataField: 'RFQ_4TH',
                    caption: this.$t('4th'),          
                    allowEditing: true,
                   
                  }, 
                  {
                    dataField: 'RAW_MAT_LST',
                    caption: this.$t('raw_mat'),          
                    allowEditing: true,
                    lookup: { dataSource: this.dataList.lstProCost, displayExpr:'NAME', valueExpr: 'CODE' }
                  },  
                  {
                    dataField: 'PRODUCT_COST_LST',
                    caption: this.$t('production_cost'),          
                    allowEditing: true,
                    lookup: { dataSource: this.dataList.lstProCost, displayExpr:'NAME', valueExpr: 'CODE' }
                  }, 
                  {
                    dataField: 'MOLD_DEPRE_LST',
                    caption: this.$t('mold_depreciation'),          
                    allowEditing: true,
                    lookup: { dataSource: this.dataList.lstProCost, displayExpr:'NAME', valueExpr: 'CODE' }         
                  }, 
                  {
                    dataField: 'RFQ_RECEIPT_DT',
                    caption: this.$t('rfq_receipt_date'),          
                    allowEditing: true,
                    dataType:'date'
                  }, 
                  {
                    dataField: 'RFQ_REQUEST_DT',
                    caption: this.$t('requested_reply_date'),          
                    allowEditing: true,
                    dataType:'date'
                  }, 
                  {
                    dataField: 'RFQ_SUBMISSION_DT',
                    caption: this.$t('quotation_submission_date'),          
                    allowEditing: true,
                    dataType:'date'
                  }, 
                  {
                    dataField: 'SUBMISSION_MONTH',
                    caption: this.$t('submission_month'),          
                    allowEditing: false,
                  }, 
                 
                  {
                    dataField: 'ATTACH_FILE',
                    caption: this.$t('submitted_quotation'),          
                    allowEditing: false,
                  },  
                  {
                    dataField: 'REQ_FEEDBACK',
                    caption: this.$t('feedback'),          
                    allowEditing: true,
                  },  
                  {
                    dataField: 'RFQ_REPLY_DT',
                    caption: this.$t('review_date_of_research_team'),          
                    allowEditing: true,
                    dataType:'date'
                  }                                                         
                ]"
              
              />
                </v-col>
              </v-row>
            </v-card>                      
          </v-col>
        </v-row>
      </v-col>
    </v-row>    
       
    <confirm-dialog ref="confirmDialog" @onConfirm="onClickButton('btnAgreeCF')"></confirm-dialog>
    <free-item-dialog ref="refFreeItemDialog" @callBackData="callBackFreeItem" />
    <alert-dialog ref="alertDialog"></alert-dialog>
    <attach-file ref="RequestFile" @returnUploadFile="mappingRequestFile"></attach-file>
    <item-logistic-dialog ref="refItemLogisticDialog"  @callBackData="callBackItemLogistic" />
    <logistic-code-dialog ref="refLogisticCode"  @callBackData="callBackLogisticCode" />
  </v-container>
</template>

<script>

import ConfirmDialog from "@/components/dialog/ConfirmDialog";
import AlertDialog from "@/components/dialog/AlertDialog";

import FreeItemDialog from "@/components/dialog/FreeItemDialog";
import DataGridView from "@/components/control/DataGridView";
import DateControlPicker from '@/components/control/DateControl';
import DatePicker from "@/components/control/DatePicker";
import commonDialog from '@/components/dialog/CommonCodeDialog';
import AttachFile from '@/components/part/30/10/3010080_request_file';
import ItemLogisticDialog from '@/components/dialog/ItemLogisticDialog'
import LogisticCodeDialog from '@/components/dialog/LogisticCodeDialog'

// import FreeItemDialog from "@/components/dialog/FreeItemDialog";

export default {
  layout: "default",
  middleware: "user",

  components: {
    'attach-file' :AttachFile ,
    'common-code-dialog' : commonDialog,
    "free-item-dialog": FreeItemDialog,
     'date-control': DateControlPicker,
     "date-picker": DatePicker,
     'logistic-code-dialog': LogisticCodeDialog,
    DataGridView,
    ItemLogisticDialog,   
    ConfirmDialog,
    AlertDialog
  },
  data: () => ({
    selectedYear:  new Date().toISOString().substr(0, 4), 
    currentDate:    new Date().toISOString().substr(0, 10).replaceAll("-",""),
    headerGrid: [],
    dataList: {
      lstStatus:[
          { CODE: "1",NAME: "1. Submit"},
          { CODE: "2",NAME: "2. Drop"},
          { CODE: "3",NAME: "3. Pending"}
        ],
      lstStatus2: [
          { CODE: "",NAME: "All"},
          { CODE: "1",NAME: "1. Submit"},
          { CODE: "2",NAME: "2. Drop"},
          { CODE: "3",NAME: "3. Pending"}
          
        ],  
      lstOrderNo:[
          { CODE: "0",NAME: "0"},
          { CODE: "1",NAME: "1"},
          { CODE: "2",NAME: "2"},
          { CODE: "3",NAME: "3"},
          { CODE: "4",NAME: "4"},
          { CODE: "5",NAME: "5"}
        ],
      lstProCost:[
          { CODE: "0",NAME: "0"},
          { CODE: "1",NAME: "1"}          
        ], 
      lstYear: [{CODE:"1999",NAME:"1999"}],   
      lstCustGroup: [],           
      lstPriceType: [],    
      lstCCY: [],
      selectList:[],
      selectedDatas:[]
    },
    selectedTab: "1",
    workingDataRow:'',
    parentCode:'',
    modelSearch: {
      P_FROM_DT: "",
      P_TO_DT: "",     
      P_RFG_NO_SEARCH:"",
      P_ITEM_SEARCH:"",
      P_STATUS:""
    },   
     
    dataGrid2: [],

    objClick: "",
      
    gw_btnSave: { disabled: false, visibled: true },
   
    cellDblClickGrdDetail: {}
  }),
  created() {
    /*TODO: */  
    
  },


  watch: {},
  mounted() {
    /*TODO: */
    this.onSetYear();
    //this.onSetHeader(); 
    this.LG_SEL_3010080_LST(["CUSTGROUP", "", this.user.PK]);
    this.LG_SEL_3010080_LST(["PRICETYPE", "", this.user.PK]);
    this.LG_SEL_3010080_LST(["CCY", "", this.user.PK]);
  
    // this.LG_SEL_3010080_LST(["PROCESS", "", this.user.PK]);
    // this.LG_SEL_3010080_LST(["WORKSHIFT", "", this.user.PK]);
    // this.LG_SEL_3010080_LST(["ORDERTYPE", "", this.user.PK]);
    // this.LG_SEL_3010080_LST(["LINE2", "", this.user.PK]);
    // this.LG_SEL_3010080_LST(["CONFIRM_YN", this.model_Right.TLG_PB_FACTORY_PK, this.user.PK]);
  },
  computed: {
    user() {
      return this.$store.getters["auth/user"];
    }, 
     heightGrid_detail() {
        if( this.windowHeight >= 969)
        {
            return this.windowHeight * 0.8;
        }
        else
        {
            return this.windowHeight * 0.75;
        }    
    },
  },
  methods: {
   
    onSetYear()
    {      
      for (var i = 2000; i<=2099; i++){
        this.dataList.lstYear.unshift({ CODE: i, NAME: i });       
      }     
    },
    
    valueChanged(e, colName, data) {
        const newValue = e.value ? 'Y' : 'N'
        this.changeValue(newValue, colName, data.PK, true)
      },

      changeValue(value, key, pk, isModified) {
        this.dataGrid2.map((item, index) => {
          if(item.PK === pk) {
            this.$set(item, key, value)
            if(isModified && item.PK && item._rowstatus != "I") {
              item._rowstatus = "U";
            }
          }
        })
      },


    onClickButton(obj) {
      switch (obj) {
        case "btnSearch":
        
          break; 
        case "btnAddNew1": 
          this.onAddNew();                
          break;        
        case "btnAddNew2": 
         // this.onAddNew();       
          this.$refs.refFreeItemDialog.dialogIsShow = true;
          this.$refs.refFreeItemDialog.dataGrid1 = [];
          this.$refs.refFreeItemDialog.dataGrid2 = [];
          break;
          //this.$refs.refDialogMasterWi.dataGridMaster = [];
          //this.$refs.refDialogMasterWi.dataGridDetail = [];
          //this.$refs.refDialogMasterWi.dataGridSelect = [];
          //this.$refs.refDialogMasterWi.dialogIsShow = true;
          // this.$refs.ref_4070051.dataGrid1 = [];
          // this.$refs.ref_4070051.dataGrid2 = [];
          break;
        case "btnSave":
          this.objClick = "btnSave";
          this.$refs.confirmDialog.showConfirm(
            this.$t("do_you_want_save")
          );
          break;
        case "btnDelete":
          this.objClick = "btnDelete";
          this.$refs.confirmDialog.showConfirm(
            this.$t("do_you_want_delete"),
            "warning"
          );
          break;       
             
        case "btnAgreeCF":                   
         if (this.objClick == "btnSave") {
            this.onSaveGrid()     ;  
          } else if (this.objClick == "btnDelete") {
            this.onDeleteGrid();
          } 
          break;        
      }
    },

    onAddNew() {     
        let insertRow = {};
        insertRow.PK=this._uniqueID();
        insertRow.YYYY= this.selectedYear;
        insertRow.SEQ= "";
        insertRow.RFQ_NO= "";
        insertRow.BUYER_NAME= "";
        insertRow.RFQ_STATUS= "1";
        insertRow.CUST_GROUP_NM = "";//this.dataList.lstCustGroup[0]["CODE"];
        insertRow.FINAL_CUST_NAME= "";
        insertRow.RELEVANT_NO= "";
        insertRow.DRAWING_NO= "";
        insertRow.PARTNER_ITEM_CODE= "";
        insertRow.ITEM_NAME= "";
        insertRow.PRODUCT_IMG= "";
        insertRow.ANN_EST_QTY= "";
        insertRow.RFQ_WEIGHT= "";
        insertRow.RFQ_WIDTH= "";
        insertRow.RFQ_LENGTH= "";
        insertRow.RFQ_HEIGHT= "";
        insertRow.RAW_MAT_DRAW= "";
        insertRow.RAW_MAT_QUATATION= "";
        insertRow.AVG_EX_RATE= "";
        insertRow.PURCHASE_PRICE= "";
        insertRow.CCY= this.dataList.lstCCY[0]["CODE"];
        insertRow.INCOTERMS_NM = "";//this.dataList.lstPriceType[0]["CODE"];
        insertRow.RFQ_1ST= "0";
        insertRow.RFQ_2ND= "0";
        insertRow.RFQ_3RD= "0";
        insertRow.RFQ_4TH= "0";
        insertRow.RAW_MAT_LST= "";
        insertRow.PRODUCT_COST_LST= "0";
        insertRow.MOLD_DEPRE_LST= "";
        insertRow.RFQ_RECEIPT_DT= "";
        insertRow.RFQ_REQUEST_DT= this.currentDate ;
        insertRow.RFQ_SUBMISSION_DT= "";
        insertRow.SUBMISSION_MONTH= "";
        insertRow.CHARGER_NM= "";
        insertRow.ATTACH_FILE= "";
        insertRow.REQ_FEEDBACK= "";
        insertRow.RFQ_REPLY_DT= "";
        insertRow.CUST_GROUP= "";
        insertRow.INCOTERMS = "";
        insertRow.TLG_IT_ITEM_PK= "";
        insertRow.PRODUCT_IMG_PK= "";
        insertRow.FILE_PK= "";    
  
        this.$refs.grdDetail.addRowStruct(insertRow);   

            // PK:"",
            // YYYY: this.selectedYear,
            // SEQ: "",
            // RFQ_NO: "",
            // BUYER_NAME: "",
            // RFQ_STATUS: "1",
            // CUST_GROUP_NM: this.dataList.lstCustGroup[0]["CODE"],
            // FINAL_CUST_NAME: "",
            // RELEVANT_NO: "",
            // DRAWING_NO: "",
            // PARTNER_ITEM_CODE: "",
            // ITEM_NAME: "",
            // PRODUCT_IMG: "",
            // ANN_EST_QTY: "",
            // RFQ_WEIGHT: "",
            // RFQ_WIDTH: "",
            // RFQ_LENGTH: "",
            // RFQ_HEIGHT: "",
            // RAW_MAT_DRAW: "",
            // RAW_MAT_QUATATION: "",
            // AVG_EX_RATE: "",
            // PURCHASE_PRICE: "",
            // CCY: this.dataList.lstCCY[0]["CODE"],
            // INCOTERMS: this.dataList.lstPriceType[0]["CODE"],
            // RFQ_1ST: "0",
            // RFQ_2ND: "0",
            // RFQ_3RD: "0",
            // RFQ_4TH: "0",
            // RAW_MAT_LST: "",
            // PRODUCT_COST_LST: "0",
            // MOLD_DEPRE_LST: "",
            // RFQ_RECEIPT_DT: "",
            // RFQ_REQUEST_DT: this.currentDate ,
            // RFQ_SUBMISSION_DT: "",
            // SUBMISSION_MONTH: "",
            // CHARGER_NM: "",
            // ATTACH_FILE: "",
            // REQ_FEEDBACK: "",
            // RFQ_REPLY_DT: "",
            // CUST_GROUP: "",
            // TLG_IT_ITEM_PK: "",
            // PRODUCT_IMG_PK: "",
            // FILE_PK: ""                    
          // });                  
    },
    

    callBackFreeItem(objData) {
      if (objData) {
        objData.forEach(item => {
          this.$refs.grdDetail.addRowStruct({           
            PK:this._uniqueID(),
            YYYY: this.selectedYear,
            SEQ: "",
            RFQ_NO: "",
            BUYER_NAME: "",
            RFQ_STATUS: "1",
            CUST_GROUP_NM: "", // this.dataList.lstCustGroup[0]["CODE"],
            FINAL_CUST_NAME: "",
            RELEVANT_NO: "",
            DRAWING_NO: "",
            PARTNER_ITEM_CODE: "",
            ITEM_NAME: item.ITEM_NAME,
            PRODUCT_IMG: "",
            ANN_EST_QTY: "",
            RFQ_WEIGHT: "",
            RFQ_WIDTH: "",
            RFQ_LENGTH: "",
            RFQ_HEIGHT: "",
            RAW_MAT_DRAW: "",
            RAW_MAT_QUATATION: "",
            AVG_EX_RATE: "",
            PURCHASE_PRICE: "",
            CCY: this.dataList.lstCCY[0]["CODE"],
            INCOTERMS_NM: "", // this.dataList.lstPriceType[0]["CODE"],
            RFQ_1ST: "0",
            RFQ_2ND: "0",
            RFQ_3RD: "0",
            RFQ_4TH: "0",
            RAW_MAT_LST: "",
            PRODUCT_COST_LST: "0",
            MOLD_DEPRE_LST: "",
            RFQ_RECEIPT_DT: "",
            RFQ_REQUEST_DT: this.currentDate ,
            RFQ_SUBMISSION_DT: "",
            SUBMISSION_MONTH: "",
            CHARGER_NM: "",
            ATTACH_FILE: "",
            REQ_FEEDBACK: "",
            RFQ_REPLY_DT: "",
            CUST_GROUP: "",
            INCOTERMS: "",
            TLG_IT_ITEM_PK: item.TLG_IT_ITEM_PK,
            PRODUCT_IMG_PK: "",
            FILE_PK: ""                    

          });
        });
      }
    },
    
    /* ---------------------*/
    onCellDbClick(item) { 
        this.workingDataRow = item;  
        if (item.column.dataField == "PRODUCT_IMG" || item.column.dataField == "ATTACH_FILE")
        {
            if (item.data._rowstatus != 'i')
            {               
                let params = [
                    item.data._rowstatus,
                    item.data.PK                   
                ]
                this.$refs.RequestFile.dataList = [];
                this.$refs.RequestFile.dialogIsShow = true;
                this.$refs.RequestFile.masterPK = item.data.PK;
                this.$refs.RequestFile.table_name = "TLG_RFQ_OTM";
                this.$refs.RequestFile.procedure_upload = "LG_UPD_3010080_UP_TO_FOLDER";
                this.$refs.RequestFile.folder = "3010080";
                this.$refs.RequestFile.procedure_search = "LG_SEL_3010080_UPLOAD_IMG";
                this.$refs.RequestFile.procedure_save = "LG_UPD_3010080_UPLOAD_IMG";
                if (item.column.dataField == "PRODUCT_IMG") {
                    this.$refs.RequestFile.radioGroup = "2";                    
                } else {
                    this.$refs.RequestFile.radioGroup = "1";                    
                }
                this.$refs.RequestFile.isDisTaskResult = this.isDisRequest;
                this.$refs.RequestFile.isCreateMaster = false
                this.$refs.RequestFile.procedure_create_master = ""
                this.$refs.RequestFile.params_create_master = params

            }
             else{
              this.showNotification("warning", "Information", this.$t("please_save_detail_first"));
            }
        }   
        else if(item.column.dataField == "CUST_GROUP_NM")  
          {         
            this.objClick = "CUST_GROUP_NM";   
            this.$refs.refLogisticCode.gw_GroupCode= "BPG002";
            this.$refs.refLogisticCode.dialogIsShow = true;
                      
            //this.parentCode = 'BPG002';
            //this.$refs.commoncode.dialogIsShow = true;
          }
        // else if(item.column.dataField == "INCOTERMS_NM")  
        //   { 
        //     this.objClick = "INCOTERMS_NM";
        //     this.$refs.refLogisticCode.gw_GroupCode= "LGCM0130";
        //     this.$refs.refLogisticCode.dialogIsShow = true;                                
        //   }  
        else if(item.column.dataField == "ITEM_NAME")  
          {
            //this.$refs.refItemLogisticDialog.dialogIsShow = true;
            //this.$refs.refItemLogisticDialog.gw_GroupType = "||Y|Y||";
            // this.$refs.refFreeItemDialog.dialogIsShow = true;
            // this.$refs.refFreeItemDialog.dataGrid1 = [];
            // this.$refs.refFreeItemDialog.dataGrid2 = [];
          }  
       
    },
    
    callBackItemLogistic(data){
      if(data){
        this.$refs.grdDetail.setCellValue("TLG_IT_ITEM_PK", data.PK, this.workingDataRow.data.PK);
        this.$refs.grdDetail.setCellValue("ITEM_NAME", data.ITEM_NAME, this.workingDataRow.data.PK);       
        this.$refs.refFreeItemDialog.dataGrid1 = [];
      }
    },
    
    callBackLogisticCode(data){
       if (data)
       {    
         if (this.objClick == "CUST_GROUP_NM")    {
           this.$refs.grdDetail.setCellValue("CUST_GROUP_NM", data[0].CODE_NM, this.workingDataRow.data.PK);
           this.$refs.grdDetail.setCellValue("CUST_GROUP", data[0].CODE, this.workingDataRow.data.PK); 
         }
         else if(this.objClick == "INCOTERMS_NM")
         {
           this.$refs.grdDetail.setCellValue("INCOTERMS_NM", data[0].CODE_NM, this.workingDataRow.data.PK);
           this.$refs.grdDetail.setCellValue("INCOTERMS", data[0].CODE, this.workingDataRow.data.PK); 
         }
         
       }
        
    },
     /* ---------------------*/
    onAddNew_old()
    {         
      this.$refs.grdDetail.addRowStruct({
          PK:"",
          YYYY: this.selectedYear,
          SEQ: "",
          RFQ_NO: "",
          BUYER_NAME: "",
          RFQ_STATUS: "1",
          CUST_GROUP_NM: "",
          FINAL_CUST_NAME: "",
          RELEVANT_NO: "",
          DRAWING_NO: "",
          PARTNER_ITEM_CODE: "",
          ITEM_NAME: "",
          PRODUCT_IMG: "",
          ANN_EST_QTY: "",
          RFQ_WEIGHT: "",
          RFQ_WIDTH: "",
          RFQ_LENGTH: "",
          RFQ_HEIGHT: "",
          RAW_MAT_DRAW: "",
          RAW_MAT_QUATATION: "",
          AVG_EX_RATE: "",
          PURCHASE_PRICE: "",
          CCY: "",
          INCOTERMS: "",
          RFQ_1ST: "0",
          RFQ_2ND: "0",
          RFQ_3RD: "0",
          RFQ_4TH: "0",
          RAW_MAT_LST: "",
          PRODUCT_COST_LST: "",
          MOLD_DEPRE_LST: "",
          RFQ_RECEIPT_DT: "",
          RFQ_REQUEST_DT: "",
          RFQ_SUBMISSION_DT: "",
          SUBMISSION_MONTH: "",
          CHARGER_NM: "",
          ATTACH_FILE: "",
          REQ_FEEDBACK: "",
          RFQ_REPLY_DT: "",
          CUST_GROUP: "",
          TLG_IT_ITEM_PK: "",
          PRODUCT_IMG_PK: "",
          FILE_PK: ""                    
          });
          
        },
    /* ---------------------*/
    onSearchGrid()
     {
        this.$refs.grdDetail.loadData();   
     },
    /* ---------------------*/
    onSaveGrid() {       
      this.$refs.grdDetail.saveData()
    },
    /* ---------------------*/
    onDeleteGrid() {
       this.$refs.grdDetail.deleteRows()
    },
    /* ---------------------*/  
    
    async onReport() {
        let p_param = [this.selectedYear, this.modelSearch.P_FROM_DT,this.modelSearch.P_TO_DT, this.modelSearch.P_RFG_NO_SEARCH, this.modelSearch.P_ITEM_SEARCH, this.modelSearch.P_STATUS];
        let report_no = "01";
        let report_path = "";
        let startSalCol = 12;
        let reportHeader = {};
        let hiddenCols = [];
        let excel = [];

        reportHeader={
          USER_NAME: this.user.USER_NAME
        };


        switch(report_no) { 
          case "01": {
            report_path = "report/30/10/rpt_3010080_01.xlsx"; 


            excel = [
              //sheet1
              {
                sheet: 1,
                insertRows: [
                  {   
                    sequence: "continue",
                    startRow: 7, proc: "LG_RPT_3010080_1", params: [...p_param], imagePathColumns: ["PRODUCT_IMG"], dateColumns: [ "RFQ_RECEIPT_DT", "RFQ_REQUEST_DT", "RFQ_SUBMISSION_DT", "RFQ_REPLY_DT"] , stringColumns: [ "RFQ_NO"],
                  }
                ],
              },
            ];

            break;
          }

          default: report_path=""; break;
        }

        if(!report_path) {
          this.showNotification(
              "danger",
              this.$t("please_select_report"),
              "",
              4000
            );
          return;
        }

        //this.isProcessing = true;

        const res = await this.$axios.$get('/dso/makereport', { responseType: "blob", params:{ template:  report_path ,excel: JSON.stringify(excel)  } }  );
        if(res){
          
          let blob = new Blob([res], {
            type:
              "application/vnd.openxmlformats-officedocument.spreadsheetml.sheet"
          });
          let url = window.URL.createObjectURL(blob);
          window.open(url);

        } else {
          
          this.showNotification(
            "danger",
            this.$t("fail_to_export_report"),
            "",
            4000
          );
        }

        //this.isProcessing = false;

      },
     
   async onReport_old() {      
      try {
        params2=[this.selectedYear, this.modelSearch.P_FROM_DT,this.modelSearch.P_TO_DT, this.modelSearch.P_RFG_NO_SEARCH, this.modelSearch.P_ITEM_SEARCH, this.modelSearch.P_STATUS];
        let wh_name = '' 
        if( this.itemWarehouse.filter((item) => item.PK == this.lstWareHouse).length > 0)
        {
          wh_name = this.itemWarehouse.filter((item) => item.PK == this.lstWareHouse)[0].TEXT
        }
       
        this.processingDialog = true;
        var res = null;       
        res = await this.$axios.$get("/report/rpt5060020/" + this.lstReportList, {
          responseType: "blob",
          params: {
            para: params2,
            warehouse:wh_name,
            fromDate:this.inputFromDate,
            toDate:this.inputToDate,
            company:this.lstCompany
          }
        });

       
        if (res) {
          this.processingDialog = false;

          let blob = new Blob([res], {
            type:
              "application/vnd.openxmlformats-officedocument.spreadsheetml.sheet"
          });

          this.showNotification(
            "success",
            this.$t("export_report_successful"),
            "",
            4000
          );
          

          

          let url = (window.URL
            ? window.URL
            : window.webkitURL
          ).createObjectURL(blob);
          //console.log(url)
          window.open(url);

          // let url = window.URL.createObjectURL(blob);
          // //console.log(url)
          // window.open(url);

        } else {
          this.processingDialog = false;
          this.showNotification(
            "danger",
            this.$t("fail_to_export_report"),
            "",
            4000
          );
        }
      } catch (e) {
        this.processingDialog = false;
        this.showNotification("danger", e.message, "", 4000);
      }
    },
    /*NOTE: */
    async LG_SEL_3010080_LST(_param) {
      const dso = {
        type: "list",
        selpro: "LG_SEL_3010080_LST",
        para: _param
      };
      let seft = this ;
      switch (_param[0]) {        
        case "CUSTGROUP":
         // this.dataList.lstCustGroup = await this._dsoCall(dso,"select",false);      
           const result = await this._dsoCall(dso, "select", false);
           if (result) {
              for (let i = result.length -1; i >=0; i-- )
              {
                  this.dataList.lstCustGroup.unshift({ CODE: result[i]["CODE"], NAME: result[i]["NAME"] });   
              }                  
            } else {              
                seft.dataList.lstCustGroup = [];
            }      
                        
          break;    
        case "PRICETYPE":
          const result2 = await this._dsoCall(dso, "select", false);
           if (result2) {
              for (let i = result2.length -1; i >=0; i-- )
              {
                  this.dataList.lstPriceType.unshift({ CODE: result2[i]["CODE"], NAME: result2[i]["NAME"] });   
              }                  
            } else {              
                seft.dataList.lstPriceType = [];
            }                                                      
          break;  
        case "CCY":
          const result3= await this._dsoCall(dso, "select", false);
           if (result3) {
              for (let i = result3.length -1; i >=0; i-- )
              {
                  this.dataList.lstCCY.unshift({ CODE: result3[i]["CODE"], NAME: result3[i]["NAME"] });   
              }                  
            } else {              
                seft.dataList.lstCCY = [];
            }                                                      
          break;    
      }      
    }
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
