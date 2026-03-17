<template>
  <v-container fluid class="px-0 pt-2" v-resize="onResize">
    <v-row align="center" justify="space-between" no-gutters>
      <v-col md="12" sm="12" lg="12" cols="12" class="d-flex align-center">
        <date-picker
          :inputValue="modelSearch.CURRENT_DATE"
          :label="$t('current_date')"
          @returnValue="modelSearch.CURRENT_DATE = $event"
          :isDisabled="true"
          class="pr-2"
        ></date-picker>
        <v-select
          persistent-hint
          hide-details
          dense
          v-model="modelSearch.CURRENT_WEEK"
          :items="dataCurrentWeek"
          item-text="CODEDESC"
          item-value="CODEKEY"
          :label="$t('current_week')"
          disabled
          class="pr-2"
        />
        <v-text-field
          persistent-hint
          hide-details
          dense
          clearable
          :label="$t('customer')"
          v-model="modelSearch.CUSTOMER"          
          :disabled="isProcessing"
          class="pr-2"
        />
        <v-text-field
          persistent-hint
          hide-details
          dense
          clearable
          :label="$t('item')"
          v-model="modelSearch.ITEM"          
          :disabled="isProcessing"
          class="pr-2"
        />

        <date-control
          type="years"
          :value="modelSearch.YEAR_FROM"
          @returnValue="modelSearch.YEAR_FROM = $event"
          :label="$t('year')"                  
        />
        <v-select
          persistent-hint
          hide-details
          dense
          v-model="modelSearch.WEEK_FROM"
          :items="dataWeekFrom"
          item-text="CODEDESC"
          item-value="CODEKEY"
          :label="$t('week_from')"
          :disabled="isProcessing"
          @change="onChangeWeekFrom"
          class="pr-2"
        />
        <date-control
          type="years"
          :value="modelSearch.YEAR_TO"
          @returnValue="modelSearch.YEAR_TO = $event"
          :label="$t('year')"
          @change="onChangeYearTo"
        />
        <v-select
          persistent-hint
          hide-details
          dense
          v-model="modelSearch.WEEK_TO"
          :items="dataWeekTo"
          item-text="CODEDESC"
          item-value="CODEKEY"
          :label="$t('week_to')"
          :disabled="isProcessing"
          class="pr-2"
          @change="onChangeWeekTo" 
        />       
        <v-btn
          icon
          tile
          :color="currentTheme"
          @click="onSearch"
          :disabled="isProcessing"
        >
          <v-icon>mdi-magnify</v-icon>
        </v-btn>
        <v-btn
          icon
          tile
          :color="currentTheme"
          :disabled="isProcessing"
          @click="onSave"
        >
          <v-icon>mdi-content-save</v-icon>
        </v-btn>
        <v-tooltip bottom>
          <template v-slot:activator="{ on }">
            <v-btn
              icon
              tile
              v-on="on"
              :color="currentTheme"
              :disabled="isProcessing"
              @click="processData"
            >
              <v-icon>mdi-cog</v-icon>
            </v-btn>
          </template>
          <span>{{ $t("process") }}</span>
        </v-tooltip>
         <v-select
          persistent-hint
          hide-details
          dense
          v-model="modelSearch.WEEKREQ"
          :items="dataWeekReq"
          item-text="CODEDESC"
          item-value="CODEKEY"
          :label="$t('week')"
          :disabled="isProcessing"
          class="pr-2"
        />

        <v-tooltip bottom>
          <template v-slot:activator="{ on }">
            <v-btn
              icon
              tile
              color="success"
              :disabled="isProcessing"
              @click="onConfirm"
              v-on="on"
            >
              <v-icon>mdi-check-circle</v-icon>
            </v-btn>
          </template>
          <span>{{ $t("confirm") }}</span>
        </v-tooltip>
        <v-tooltip bottom>
          <template v-slot:activator="{ on }">
            <v-btn
              icon
              tile
              color="error"
              :disabled="isProcessing"
              @click="onCancel"
              v-on="on"
            >
              <v-icon>mdi-cancel</v-icon>
            </v-btn>
          </template>
          <span>{{ $t("cancel") }}</span>
        </v-tooltip>
      </v-col>
    </v-row> 
    <v-row cols="12">
      <DataGridView
        ref="gridContainer"
        :header="this.headerGrid"
        upd_procedure ="LG_UPD_2020040_01"
        sel_procedure="BPG_SEL_2020040_01"      
        select_mode="Single"
        :auto_load="false"
        :max_height="limitHeight"
        :filter_paras="[
          this.modelSearch.YEAR_FROM,
          this.modelSearch.WEEK_FROM,
          this.modelSearch.YEAR_TO,
          this.modelSearch.WEEK_TO,
          this.modelSearch.CUSTOMER,
          this.modelSearch.ITEM
        ]"
        :update_paras ="['DATA_TYPE'
        ,'W1_PLAN_PK','W1'
        ,'W2_PLAN_PK','W2'
        ,'W3_PLAN_PK','W3'
        ,'W4_PLAN_PK','W4'
        ,'W5_PLAN_PK','W5'
        ,'W6_PLAN_PK','W6'
        ]"
        @onSelectionChanged="onSelectionChangedTest"
      />
    </v-row>
   <!-- <billto-dialog ref="billtoDialog" @callBackData="mappingBillTo" /> -->
  </v-container>
</template>

<script>
import { DxTreeList, DxSelection, DxColumn } from "devextreme-vue/tree-list";
import DatePicker from "@/components/control/DatePicker";
import DeleteDialog from "@/components/dialog/DeleteDialog";
import DataGridView from "@/components/control/DataGridView";
import PartnerDialog from "@/components/dialog/PartnerDialog";
import DateControl from "@/components/control/DateControl";

import { exportDataGrid } from "devextreme/excel_exporter";
import saveAs from "file-saver";
import ExcelJS from "exceljs";
import salteOrder from "@/pages/20/10/2010020";

export default {
  layout: "default",
  middleware: "user",
  components: {
    DxTreeList,
    DxSelection,
    DxColumn,
    DeleteDialog,
    "date-picker": DatePicker,
    DynamicDialog: () => import("@/components/dialog/DynamicDialog"),
    DataGridView,
    "billto-dialog": PartnerDialog,
    salteOrder,
    "date-control": DateControl
  },

  data: () => ({
    headerGrid: [],

    lstCompany: null,
    isRendering: false,
    isProcessing: false,
    lstSpecGrp: [],
    selectedRowKeys: null,
    lstSpec: [],
    masterPK: null,
    procedure_upd: ["lg_upd_2010195", "LG_UPD_2010195_1"],
    pro_exec: "",
    modelSearch: {
      CURRENT_DATE: "",
      CURRENT_WEEK: "",
      CUSTOMER: "",
      ITEM: "",
      YEAR_FROM: "",
      WEEK_FROM: "",
      YEAR_TO: "",
      WEEK_TO: "",
      WEEKREQ: "",
      WEEKMAX: "",
      CURRENT_YEAR : ""
    },
    dataArrayList: [],
    itemFactory: [],
    itemDate: [],
    itemDelivery: [],
    itemCloseYN: [],
    dialogIsShow: false,
    selectedRowsData: [],
    isShowCloseBtn: true,
    dialog: false,
    currentSelectedRowKeys: [],
    dataCurrentWeek : [],
    dataWeekFrom : [],
    dataWeekTo : [],
    dataWeekReq : []            
  }),

  computed: {
    user() {
      return this.$store.getters["auth/user"];
    },

    limitHeight() {
      switch (this.$vuetify.breakpoint.name) {
        case "xl":
          return this.windowHeight * 0.84;
          break;
        case "lg":
          return this.windowHeight * 0.8;
          break;
        default:
          return this.windowHeight * 0.8;
      }
    }
  },

  created() {
    this.lstCompany = this.user.TCO_COMPANY_PK;
  },
  mounted() {
    this.InnitList()
    this.onSetHeader();
  },
  watch: {
      "modelSearch.YEAR_FROM"(value)
      {
         this.onChangeYearFrom()
      },
       "modelSearch.YEAR_TO"(value)
      {
        this.onChangeYearTo()
      },
      dataWeekReq(value)
      {
          this.onSetHeader()
      }    
  },

  methods: {
    onSetHeader() {
      let headerobj = [
        {
          dataField: "PARTNER_NAME",
          caption: this.$t("customer"),          
          allowEditing: false
        },
        {
          dataField: "ITEM_CODE",
          caption: this.$t("item_code"),          
          allowEditing: false
        },
        {
          dataField: "ITEM_NAME",
          caption: this.$t("item_name"),
          allowEditing: false
        },
        {
          dataField: "BEF_STOCK",
          caption: this.$t("begin"),
          allowEditing: false
        },
        {
          dataField: "BEF_CAST_STOCK",
          caption: this.$t("begin_casting"),
          allowEditing: false,          
        },
        {
          dataField: "TT_BEF_STOCK",
          caption: this.$t("begin_total"),
          allowEditing: false
        },
        {
          dataField: "MIN_WEEK",
          caption: this.$t("min_week"),
          allowEditing: false
        },
        {
          dataField: "MAX_WEEK",
          caption: this.$t("max_week"),
          allowEditing: false,
          formatFloat: 2
        },
        {
          dataField: "DATA_TYPE",
          caption: this.$t("data_type"),
          allowEditing: false
        }
      ];
      let seq = 1
      this.dataWeekReq.forEach((element) => {
         headerobj.push({
          caption: element.CODEDESC,
          columns: [
            {
              dataField: "W"+seq,
              caption: this.$t("qty"),
              allowEditing: true
            },
            {
              dataField: "WEEK_NUM_"+seq,
              caption: this.$t("week"),
              allowEditing: false
            },
            {
              dataField: "GAP_"+seq,
              caption: this.$t("gap"),
              allowEditing: false
            }
          ]
        });
        seq++
      });
      this.headerGrid = headerobj;
    },

    async getCurrentWeek(params) {
      const dso = {
        type: "list",
        selpro: "LG_SEL_2020040_LST_02",
        para: params
      };
      const result = await this._dsoCall(dso, "select", false);
      if (result) {
       this.dataCurrentWeek = result;       
      } else {
        this.dataCurrentWeek = [];
      }
    },

   async getWeekFrom() {
      const dso = {
        type: "list",
        selpro: "LG_SEL_2020040_LST_01",
        para: [this.modelSearch.YEAR_FROM , '','FROM']
      };
      const result = await this._dsoCall(dso, "select", false);
      if (result) {
       this.dataWeekFrom = result;       
      } else {
        this.dataWeekFrom = [];
      }
    },

    async getWeekTo() {
      const dso = {
        type: "list",
        selpro: "LG_SEL_2020040_LST_01",
        para: ['' , this.modelSearch.YEAR_TO,'TO']
      };
      const result = await this._dsoCall(dso, "select", false);
      if (result) {
       this.dataWeekTo = result;       
      } else {
        this.dataWeekTo = [];
      }
    },

    async getWeekReq() {
      const dso = {
        type: "list",
        selpro: "BPG_SEL_2020040_02",
        para: [this.modelSearch.YEAR_FROM , this.modelSearch.WEEK_FROM , this.modelSearch.YEAR_TO , this.modelSearch.WEEK_TO]
      };
      const result = await this._dsoCall(dso, "select", false);
      if (result) {
       this.dataWeekReq = result;       
      } else {
        this.dataWeekReq = [];
      }
    },    

 async getControlWeek() {
      const dso = {
        type: "list",
        selpro: "LG_SEL_2020040_CTRL_1",
        para: [this.modelSearch.CURRENT_DATE]
      };
      const result = await this._dsoCall(dso, "select", false);
      if (result) {            
       this.modelSearch.CURRENT_DATE = result[0].CUR_DT;       
       this.modelSearch.CURRENT_WEEK = result[0].CUR_WEEK_NO;     
       this.modelSearch.WEEK_FROM = result[0].FROM_WEEK_NO;      
       this.modelSearch.WEEK_TO = result[0].TO_WEEK_TO;      
       this.modelSearch.WEEKMAX = result[0].WEEKMAX;   
       this.modelSearch.CURRENT_YEAR = result[0].CUR_YEAR;       

      } else {
       this.modelSearch.CURRENT_DATE = ''
       this.modelSearch.CURRENT_WEEK = ''
       this.modelSearch.WEEK_FROM = ''      
       this.modelSearch.WEEK_TO = ''
       this.modelSearch.WEEKMAX = ''
       this.modelSearch.CURRENT_YEAR = ''
      }
    },    

    async processData() {
      const dso = {
        type: 'process',
        updpro: 'BPG_PRO_2020040_01',
          para: ['PROCESS' , this.modelSearch.CURRENT_YEAR , this.modelSearch.CURRENT_WEEK 
        , this.modelSearch.YEAR_FROM , this.modelSearch.WEEK_FROM
        , this.modelSearch.YEAR_TO , this.modelSearch.WEEK_TO
        ]
      }
      let row = await this._dsoCall(dso, 'update', false);
      if (row) {
        this.showNotification("success", "Information", this.$t('update_dc_rate_success'));
      }
    },



    onSearch() {
       this.$refs.gridContainer.loadData();    
    },

    async InnitList() {
      const promises = [
          this.getCurrentWeek([this.modelSearch.CURRENT_DATE]),
          this.getWeekFrom(),
          this.getWeekTo(),          
           this.getWeekReq()
        //  , this.getControlWeek()            

      ];
       this.getControlWeek().then((value) => {
           this.onChangeWeekFrom()
       })    
          
               
    },

    onSave()
    {
      this.$refs.gridContainer.saveData()
    },

   async onCallProcess2(action)
   {
     if(this.modelSearch.WEEKREQ == '')
      {
        return
      }
       let v_YYYY = this.dataWeekReq.filter((x) => x.CODEKEY === this.modelSearch.WEEKREQ)[0].YYYY;
       let v_WEEK = this.dataWeekReq.filter((x) => x.CODEKEY === this.modelSearch.WEEKREQ)[0].WEEK_NO;

       const dso = {
        type: 'process',
        updpro: 'BPG_PRO_2020040_02',
        para: [action ,v_YYYY , v_WEEK]
      };
      let row = await this._dsoCall(dso, 'update', false);
      if (row) {
        this.showNotification("success", "Information", this.$t( action + 'SUCCESS'));
      }
   },

    onConfirm()
    {
      this.onCallProcess2('CONFIRM')
    },


    onCancel() 
    {
      this.onCallProcess2('UN-CONFIRM')
    },   

    onSelectionChangedTest(e) {
      this.selectedRowsData = e.selectedRowsData;
      this.currentSelectedRowKeys = e.currentSelectedRowKeys;
    },

    onSetToWeek()
    {
       let pos = this.dataWeekFrom.map(function(e) { return e.CODEKEY; }).indexOf(this.modelSearch.WEEK_FROM);
       let maxweek = 5
       if((this.dataWeekFrom.length - 1) >= (pos + maxweek))
       {
            this.modelSearch.YEAR_TO = this.modelSearch.YEAR_FROM
            this.modelSearch.WEEK_TO =  this.dataWeekTo[(pos+maxweek)].CODEKEY
       }
       else{          
           let year = parseInt(this.modelSearch.YEAR_FROM) + 1
           if(this.dataWeekTo[pos2] === 'undefined')
           {
               return
           } 
        
           this.modelSearch.YEAR_TO = ""+year
           let pos2 =  pos + maxweek - this.dataWeekFrom.length         
           this.modelSearch.WEEK_TO =  this.dataWeekTo[pos2].CODEKEY
       }

    },

    onSetFromWeek()
    {
       let pos = this.dataWeekTo.map(function(e) { return e.CODEKEY; }).indexOf(this.modelSearch.WEEK_TO);
       let maxweek = 5
       if(pos > 0)
       {
            this.modelSearch.YEAR_FROM = this.modelSearch.YEAR_TO
            this.modelSearch.WEEK_FROM =  this.dataWeekTo[(pos-maxweek)].CODEKEY
       }
       else{          
           let year = parseInt(this.modelSearch.YEAR_TO) - 1 
           if(this.dataWeekFrom[pos2] === 'undefined')
           {
               return
           }
        
           this.modelSearch.YEAR_FROM = ""+year
           let pos2 =  pos - maxweek - this.dataWeekTo.length         
           this.modelSearch.YEAR_FROM =  this.dataWeekFrom[pos2].CODEKEY
       }

    },
    onChangeWeekFrom()
    {       
         this.onSetToWeek()                 
         this.getWeekReq().then((value) => {
            if(this.dataWeekReq.length > 0)
            {
            this.modelSearch.WEEKREQ = this.dataWeekReq[0].CODEKEY            
            } 
            else
            {
                this.modelSearch.WEEKREQ = ''
            }          
            })    
    
    },
    onChangeWeekTo()
    {
        this.onSetFromWeek()      
         this.getWeekReq().then((value) =>{
            if(this.dataWeekReq.length > 0)
            {
            this.modelSearch.WEEKREQ = this.dataWeekReq[0].CODEKEY            
            } 
            else
            {
                this.modelSearch.WEEKREQ = ''
            }             
            })
    },

    onChangeYearFrom()
    {      
             this.getWeekFrom()            
    },

    onChangeYearTo()
    {
       
        this.getWeekTo()      
    }


  
  }
};
</script>
