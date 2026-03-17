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

        <date-picker
          :inputValue="modelSearch.FROM_DT"
          :label="$t('from_dt')"
          @returnValue="modelSearch.FROM_DT = $event"
          :isDisabled="true"
          class="pr-2"
        ></date-picker>
        <date-picker
          :inputValue="modelSearch.TO_DT"
          :label="$t('to_dt')"
          @returnValue="modelSearch.TO_DT = $event"
          :isDisabled="true"
          class="pr-2"
        ></date-picker>
        <date-control
          type="years"
          :value="modelSearch.YEAR"
          @returnValue="modelSearch.YEAR = $event"
          :label="$t('year')"         
        />
        <v-select
          persistent-hint
          hide-details
          dense
          v-model="modelSearch.WEEK"
          :items="dataWeek"
          item-text="CODEDESC"
          item-value="CODEKEY"
          :label="$t('week_from')"
          :disabled="isProcessing"          
          class="pr-2"
          @change="onChangeWeek"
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
              @click="processData"
              :disabled="isProcessing?isProcessing:modelSearch.CONFIRM_YN=='Y'?true:false"
            >
              <v-icon>mdi-cog</v-icon>
            </v-btn>
          </template>
          <span>{{ $t("process") }}</span>
        </v-tooltip>

        <v-tooltip bottom>
          <template v-slot:activator="{ on }">
            <v-btn
              icon
              tile
              color="success"
              :disabled="isProcessing?isProcessing:modelSearch.CONFIRM_YN=='Y'?true:false"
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
              :disabled="isProcessing?isProcessing:modelSearch.CONFIRM_YN=='N'?true:false"
              @click="onCancel"
              v-on="on"
            >
              <v-icon>mdi-cancel</v-icon>
            </v-btn>
          </template>
          <span>{{ $t("unconfirm") }}</span>
        </v-tooltip>
      </v-col>
    </v-row>
    <v-row cols="12">
      <DataGridView
        ref="gridContainer"
        :header="[
          {
            dataField: 'PARTNER_NAME',
            caption: this.$t('customer'),
            allowEditing: false
          },
          {
            dataField: 'ITEM_CODE',
            caption: this.$t('item code'),
            allowEditing: false
          },
          {
            dataField: 'ITEM_NAME',
            caption: this.$t('item name'),
            allowEditing: false
          },
          {
            dataField: 'UOM',
            caption: this.$t('uom'),
            allowEditing: false
          },
          {
            dataField: 'BEF_STOCK',
            caption: this.$t('bef stock'),
            allowEditing: false
          },
          {
            dataField: 'BEF_CAST_STOCK',
            caption: this.$t('bef casting stock'),
            allowEditing: false
          },
          {
            dataField: 'TOTAL_STOCK',
            caption: this.$t('total stock'),
            allowEditing: false
          },
          {
            dataField: 'PLAN_IN',
            caption: this.$t('prod plan'),
            allowEditing: true
          },
          {
            dataField: 'PLAN_OUT',
            caption: this.$t('deli plan'),
            allowEditing: false
          },
          {
            dataField: 'END_STOCK',
            caption: this.$t('end stock'),
            allowEditing: false
          },
          {
            dataField: 'SAFETY_STOCK',
            caption: this.$t('safety stock'),
            allowEditing: false
          },
          {
            dataField: 'Pcs/Skid',
            caption: this.$t('skid_qty'),
            allowEditing: false
          },
          {
            dataField: 'CBM_QTY',
            caption: this.$t('cbm'),
            allowEditing: false
          },
          {
            dataField: 'Weight',
            caption: this.$t('weight_qty'),
            allowEditing: false
          },
          {
            dataField: 'Total Deli',
            caption: this.$t('total_deli'),
            allowEditing: false
          },
          {
            dataField: 'Casting Item',
            caption: this.$t('casting_item'),
            allowEditing: false
          }
        ]"
        upd_procedure="BPG_UPD_2030010_01"
        sel_procedure="BPG_SEL_2030010_01"
        select_mode="Single"
        :auto_load="false"
        :max_height="limitHeight"
        :filter_paras="[
          this.modelSearch.YEAR,
          this.modelSearch.WEEK,
          this.modelSearch.CUSTOMER,
          this.modelSearch.ITEM
        ]"
        :update_paras="['PLAN_IN', 'W_PLAN_PK']"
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
    pro_exec: "",
    modelSearch: {
      CURRENT_DATE: "",
      CURRENT_WEEK: "",
      CUSTOMER: "",
      ITEM: "",
      YEAR: "",
      WEEK: "",
      FROM_DT: "",
      TO_DT: "",
      WEEKMAX:"",
      CURRENT_YEAR: "",
      CONFIRM_YN:"N"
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
    dataCurrentWeek: [],
    dataWeek: []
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
    this.InnitList();
  },
  watch: {
   "modelSearch.YEAR"(value)
   {
       this.getWeek().then((val) =>{
        if(this.modelSearch.YEAR == this.modelSearch.CURRENT_YEAR)
        {
           this.modelSearch.WEEK =  (this.modelSearch.CURRENT_WEEK+1)>this.modelSearch.WEEKMAX ?
                     this.modelSearch.CURRENT_WEEK : (this.modelSearch.CURRENT_WEEK+1)
        }   
        else 
        {
            this.modelSearch.WEEK = this.dataWeek[0].CODEKEY
        }     


       })
   }
  },

  methods: {

      async getControlWeek() {
      const dso = {
        type: "list",
        selpro: "BPG_SEL_2030010_CTRL_1",
        para: [this.modelSearch.CURRENT_DATE]
      };

      const result = await this._dsoCall(dso, "select", false);
      if (result) {
        this.modelSearch.CURRENT_DATE = result[0].CUR_DT;
        this.modelSearch.CURRENT_WEEK = result[0].WEEK_NO;
        this.modelSearch.FROM_DT = result[0].FROM_DT;
        this.modelSearch.TO_DT = result[0].TO_DT;
        this.modelSearch.WEEKMAX = result[0].WEEKMAX;  
        this.modelSearch.CURRENT_YEAR = result[0].CURRENT_YEAR;        

      } else {
        this.modelSearch.CURRENT_DATE = ''
        this.modelSearch.CURRENT_WEEK = ''
        this.modelSearch.FROM_DT = ''
        this.modelSearch.TO_DT = ''
        this.modelSearch.WEEKMAX = '' 
        this.modelSearch.CURRENT_YEAR = '' 
      }
    },

    async InnitList() {
      const promises = [
        this.getCurrentWeek(),        
        this.getControlWeek()
      ];
      await Promise.all(promises);
      
     
      
    },
   async getCurrentWeek() {
      const dso = {
        type: "list",
        selpro: "BPG_SEL_2030010_LST_02",
        para: [this.modelSearch.CURRENT_DATE]
      };
      const result = await this._dsoCall(dso, "select", false);
      if (result) {
        this.dataCurrentWeek = result;
      } else {
        this.dataCurrentWeek = [];
      }
    },  
  async getWeek() {
      const dso = {
        type: "list",
        selpro: "BPG_SEL_2030010_LST_01",
        para: [this.modelSearch.YEAR]
      };
      const result = await this._dsoCall(dso, "select", false);
      if (result) {
        this.dataWeek = result;
      } else {
        this.dataWeek = [];
      }
    },      
    onChangeYear()
    {
        this.getWeek()
    },

async calProcess(action) {
      const dso = {
        type: "process",
        updpro: "BPG_PRO_2030010_01",
        para: [           
          this.modelSearch.CURRENT_WEEK,
          this.modelSearch.FROM_DT,
          this.modelSearch.TO_DT,
          this.modelSearch.YEAR,
          this.modelSearch.WEEK,
          action
        ]
      };
      let row = await this._dsoCall(dso, "update", false);
      if (row) {
        this.showNotification(            
          "success",
          "Information",
          this.$t("process_success")          
        );
        this.onSearch()
      }
    },  

   processData() {
     this.calProcess("PROCESS")
    },  


    onConfirm() {
       this.calProcess("CONFIRM").then((value) => {
       this.modelSearch.CONFIRM_YN = 'Y'
       })
    },

    onCancel() {
       this.calProcess("UN-CONFIRM").then((value) => {
       this.modelSearch.CONFIRM_YN = 'N'
       })
    },

    onSearch() {
      this.$refs.gridContainer.loadData();
    },


    onSave() {
      this.$refs.gridContainer.saveData();
    },

    onChangeWeek()
    {
       this.modelSearch.CONFIRM_YN = this.dataWeek.filter(
        x => x.CODEKEY === this.modelSearch.WEEK
      )[0].CONFIRM_YN;
    },
   onSelectionChangedTest(e) {
      this.selectedRowsData = e.selectedRowsData;
      this.currentSelectedRowKeys = e.currentSelectedRowKeys;
    },    
  /* ****************** */  
  }
};
</script>
