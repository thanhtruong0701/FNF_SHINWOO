<template>
  <v-container fluid class="px-0 pt-0" v-resize="onResize">   
 <v-row no-gutters >
      <v-col cols="12" class="clsLeft pa-2">
        <v-row align="center" justify="space-between" no-gutters>
          <v-col md="12" class="pa-1">
            <v-card class="pa-2 py-2" tile>
              <v-row align="center" justify="space-between" no-gutters>
                <v-col md="12" sm="12" class="d-flex align-center">
                   <v-select
                    :label="$t('eva_year')"
                    v-model="modelSearch.P_YYYY"
                    :items="modelEval"
                    item-value="YYYY"
                    item-text="YYYY"
                    persistent-hint
                    :disabled="isProcessing"
                     :loading="isProcessing"
                    dense
                    hide-details
                    class="pr-1"
                  ></v-select>
                     <v-select
                    :label="$t('seq')"
                    v-model="modelSearch.P_SEQ"
                    :items="modelEvalSeq"
                    item-value="SEQ"
                    item-text="SEQ"
                    persistent-hint
                    :disabled="isProcessing"
                     :loading="isProcessing"                     
                    dense
                    hide-details
                    class="pr-1"                 
                  ></v-select>                               
                  <v-text-field                    
                    :label="$t('eva_title')"
                    v-model="modelSearch.EVA_TITLE"
                    persistent-hint
                    hide-details
                    dense
                    readonly
                    :loading="isProcessing"
                    class="pr-1"                 
                  ></v-text-field>
                    <v-select
                    :label="$t('item_group')"
                    v-model="modelSearch.P_ITEM_GROUP_PK"
                    :items="modelItemGroup"
                    item-value="PK"
                    item-text="GRP_NM"
                    persistent-hint
                    :disabled="isProcessing"
                     :loading="isProcessing"                     
                    dense
                    hide-details
                    class="pr-1"                 
                  ></v-select>                             
                <v-text-field                    
                    :label="$t('item')"
                    v-model="modelSearch.P_ITEM_SEARCH"
                    persistent-hint
                    hide-details
                    clearable
                    dense                    
                    :loading="isProcessing"
                    :disabled="isProcessing"
                    class="pr-1"                 
                  ></v-text-field>        
                <v-text-field                    
                    :label="$t('property')"
                    v-model="modelSearch.P_ASSET_SEARCH"
                    persistent-hint
                    hide-details
                    clearable
                    dense                    
                    :loading="isProcessing"
                    :disabled="isProcessing"
                    class="pr-1"                 
                  ></v-text-field>  
                  <v-text-field                    
                    :label="$t('grade')"
                    v-model="modelSearch.P_GRADE"
                    persistent-hint
                    hide-details
                    clearable
                    dense                    
                    :loading="isProcessing"
                    :disabled="isProcessing"
                    class="pr-1"                 
                  ></v-text-field>                                                    
                  <v-btn
                    icon
                    tile
                    :color="currentTheme"
                    :disabled="isProcessing"
                    @click="onSearchTT"
                    :loading="isProcessing"
                  >
                    <v-icon>mdi-magnify</v-icon>
                  </v-btn>
               <!--   <v-tooltip bottom>
                    <template v-slot:activator="{ on }">
                      <v-btn
                        icon
                        tile
                        :disabled="isProcessing"
                        @click="onAddNew_TT"
                        v-on="on"
                        small
                        color="success"
                      >
                        <v-icon>mdi-plus-thick</v-icon>
                      </v-btn>
                    </template>
                    <span>{{ $t("add_new") }}</span>
                  </v-tooltip>
                -->
                  <v-tooltip bottom>
                    <template v-slot:activator="{ on }">
                      <v-btn
                        icon
                        tile
                        :disabled="isProcessing"
                        @click="onDelete_TT"
                        v-on="on"
                        color="error"
                        small
                        :loading="isProcessing"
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
                        :color="currentTheme"
                        :disabled="isProcessing"
                        @click="onSave_TT"
                        v-on="on"
                        :loading="isProcessing"
                        small
                      >
                        <v-icon>mdi-content-save</v-icon>
                      </v-btn>
                    </template>
                    <span>{{ $t("save") }}</span>
                  </v-tooltip>
                </v-col>
              </v-row>
            </v-card>
          </v-col>
        </v-row>
     
       <DataGridView
          ref="grdTotal"
          :header="this.header_array"        
          sel_procedure="LG_SEL_9551030_1"
          select_mode="MultipleHideBox"
          :auto_load="false"
          :max_height="heightGridLeft3"
          :filter_paras="[
            this.modelSearch.P_YYYY,
            this.modelSearch.P_SEQ,
            this.modelSearch.P_ITEM_GROUP_PK,
            this.modelSearch.P_ITEM_SEARCH,
            this.modelSearch.P_ASSET_SEARCH,
            this.modelSearch.P_GRADE
          ]"
          upd_procedure="LG_UPD_9551030_1"
          :update_paras="[
           'ASSET_CODE'
          ,'ASSET_NAME'
          ,'PROD_DATE'
          ,'TT_SCORE'
          ,'TT_GRADE'
          ,'D1'
          ,'S1'
          ,'D2'
          ,'S2'
          ,'D3'
          ,'S3'
          ,'D4'
          ,'S4'
          ,'D5'
          ,'S5'
          ,'D6'
          ,'S6'
          ,'D7'
          ,'S7'
          ,'D8'
          ,'S8'
          ,'D9'
          ,'S9'
          ,'D10'
          ,'S10'
          ,'D11'
          ,'S11'
          ,'D12'
          ,'S12'
          ,'D13'
          ,'S13'
          ,'D14'
          ,'S14'
          ,'D15'
          ,'S15'
          ,'D16'
          ,'S16'
          ,'D17'
          ,'S17'
          ,'D18'
          ,'S18'
          ,'D19'
          ,'S19'
          ,'D20'
          ,'S20'
          ,'TLG_PROP_EVA_PERIOD_PK'
          ,'TLG_MA_ASSET_PK'
          ,'TLG_PROP_EVA_RESULT_M_PK'
          ]"          
          @onSelectionChanged="onSelectionChangedLeft"
          @cellDblClick="callcopenpopup" 
          @callSaveResult="oncallSaveResultM"
          @is_process="isProcessing=$event"      
          :default_value='{TLG_PROP_EVA_PERIOD_PK:this.modelMaster.TLG_PROP_EVA_PERIOD_PK}'      
          @row-updated="onrowUpdate"   
        /> 
      </v-col>  
    </v-row>
       

     <confirm-dialog
      ref="confirm_dialog_TT"
      @onConfirm="onDelDetail_TT"
    ></confirm-dialog>

    <alert-dialog ref="alertDialog" />

    <DynamicDialog
      ref="refDynamicDialog"
      :companyPK="user.TCO_COMPANY_PK"
      :header="dynamicHeader"
      :codeLabel="codeLabel"
      :nameLabel="nameLabel"
      :dialogTitle="dialogTitle"
      :procedure="procedure"
      :moreParas="moreParas"
      :autoSearch="autoSearch"
      @returnData="callBackDynamicDialog"
    ></DynamicDialog>
  </v-container>
</template>

<script>
import DataGridView from "@/components/control/DataGridView";
import DatePicker from "@/components/control/DatePicker";
import { exportDataGrid } from "devextreme/excel_exporter";
import confirmDialog from "@/components/dialog/ConfirmDialog";
import AlertDialog from "@/components/dialog/AlertDialog";
import { ValueType } from "exceljs";
import DateControl from "@/components/control/DateControl";
import { VAlert } from 'vuetify/lib';
import moment from "moment";


export default {
  layout: "default",
  middleware: "user",

  components: {
    "date-picker": DatePicker,
    "date-control": DateControl,
    DataGridView,
    "confirm-dialog": confirmDialog,
    "alert-dialog": AlertDialog,
    DynamicDialog: () => import("@/components/dialog/DynamicDialog")
  },

  data: () => ({

/*dynamic popup */
    dynamicHeader: [],
    codeLabel: "",
    nameLabel: "",
    dialogTitle: "",
   procedure: "lg_sel_9551030_asset",
   moreParas: [null, 90 ],
   autoSearch: true,
  /*dynamic popup end*/

  header_array : [
        {
              dataField: 'ASSET_CODE',
              caption: 'Property_ID',
              allowEditing: false
        },
       {
              dataField: 'ASSET_NAME',
              caption: 'Property_Name',
              allowEditing: false
        },
        {
                dataField: 'PROD_DATE',
                caption: 'Prod_Date',
                allowEditing: false,
                dataType:"date"
        },
        {
          caption: 'Total',
          columns:[
             {
              dataField: 'TT_SCORE',
              caption: 'TT_SCORE',
              allowEditing: false,
              formatFloat:2
            },
             {
              dataField: 'TT_GRADE',
              caption: 'Grade',
              allowEditing: false
            }
          ]
        }    
      ],


    modelSearch: {
      P_YYYY       : "",
      P_SEQ       : "",
      P_ITEM_GROUP_PK  : "",
      P_ITEM_SEARCH    : "",
      P_ASSET_SEARCH   : "",
      P_GRADE         : "",
      FROM_DT :"",
      TO_DT:"",
      PK:"",
    },
               
    modelMaster: {
     PK:"",
     TLG_PROP_EVA_PERIOD_PK:"",
     GRADE_SEQ:"",
      _rowstatus: ""
    },

    modelProperty: {
     PK:"",
     NAME:"",
     CODE:"",
     rowIndex:""
    },
                                
    modelEval:[],
    modelEvalSeq:[],
    loadStatus:true,
    selectedRowsDT:[],
	  currentSelectedDT:[],
    modelEval_TT:[],
    modelEvalSeq_TT:[],
    modelItemGroup:[],
    modelFactorName:[]
  }),

  computed: {
    user() {
      return this.$store.getters["auth/user"];
    },    
    heightGridLeft3() {
      switch (this.$vuetify.breakpoint.name) {
        case "lg":
          return this.windowHeight - 190;
          break;
        case "xl":
          return this.windowHeight - 190;
          break;
        default:
          return this.windowHeight - 190;
      }
    },
  },
  mounted() {
    this.InnitList()
     this.onSetHeader()
  },

  created() {},
  watch: {
    "modelSearch.P_YYYY"(value) {
      this.modelSearch.EVA_TITLE = ''
      this.modelEvalSeq = this.modelEval.filter(x => x.YYYY == value)  
      if(this.modelEvalSeq.length > 0)
      {        
        this.modelSearch.P_SEQ =  this.modelEvalSeq[0].SEQ         
      }      
    },
     "modelSearch.P_SEQ"(value) {       
      this.modelSearch.EVA_TITLE =this.modelEvalSeq.filter(x => x.SEQ == value)[0].EVA_TITLE
      this.modelSearch.FROM_DT =this.modelEvalSeq.filter(x => x.SEQ == value)[0].FROM_DT
      this.modelSearch.TO_DT =this.modelEvalSeq.filter(x => x.SEQ == value)[0].TO_DT
      this.modelMaster.TLG_PROP_EVA_PERIOD_PK = this.modelEvalSeq.filter(x => x.SEQ == value)[0].PK 
      this.modelMaster.GRADE_SEQ = this.modelEvalSeq.filter(x => x.SEQ == value)[0].GRADE_SEQ                
      this.moreParas=[null , 90 ,this.modelSearch.FROM_DT , this.modelSearch.TO_DT ]
      this.$refs.grdTotal.Clear()
      this.onSetHeader()
      
    }
  },

  methods: {
    async callBackDynamicDialog(item) {      
      this.modelProperty.PK = item.PK
      this.modelProperty.NAME = item.NAME
      this.modelProperty.CODE = item.CODE
      if(this.modelProperty.GRID_PK == '' && this.modelProperty.GRID_PK == null )
      {
        return
      }      
      
      this.$refs.grdTotal.setCellValue("TLG_MA_ASSET_PK", item.PK, this.modelProperty.GRID_PK)
      this.$refs.grdTotal.setCellValue("ASSET_CODE", item.CODE, this.modelProperty.GRID_PK)
      this.$refs.grdTotal.setCellValue('ASSET_NAME', item.NAME, this.modelProperty.GRID_PK)
      this.$refs.grdTotal.setCellValue('PROD_DATE', item.PROD_DATE, this.modelProperty.GRID_PK)


    },
   
    onSearchTT() {
      this.$refs.grdTotal.loadData();
    },
   
    onAddNew_Master() {
      if(this.modelMaster.TLG_PROP_EVA_PERIOD_PK == '' || this.modelMaster.TLG_PROP_EVA_PERIOD_PK == null)
      {        
         this.$refs.alertDialog.showAlert(
              "error",
              "Error",
              "PLEASE_SELECT_EVAL_YEAR_AND_SEQ"
            );
        return 
      }  
      this.$refs.grdLeft.addRow();
    },

    onAddNew_TT() {      
      if(this.modelMaster.TLG_PROP_EVA_PERIOD_PK == '' || this.modelMaster.TLG_PROP_EVA_PERIOD_PK == null)
      {
         this.$refs.alertDialog.showAlert(
              "error",
              "Error",
              "PLEASE_SELECT_EVAL_YEAR_AND_SEQ"
            );
        return 
      }  
      this.$refs.grdTotal.addRow();
    },    
   

    onDelete_TT() {
      this.$refs.confirm_dialog_TT.showConfirm(
        this.$t("do_you_want_to_delete_data"),"warning"
      );
    },

   
     async onSave_TT() {
      try {     
        const save_data = await this.$refs.grdTotal.saveData()      
      } catch (err) {
        console.log(err);
      }
    },

   async onDelDetail_TT()
    {
      try {     
        const del_data = await [
         this.$refs.grdTotal.deleteRows(),
         this.onSave_TT()
        ] 
      } catch (err) {
        console.log(err);
      }      
    },

    onSelectionChangedLeft(e) {
      this.selectedRowsData = e.selectedRowsData;
      this.currentSelectedRowKeys = e.currentSelectedRowKeys;
    },
     
    callcopenpopup(e) {      
      /*if(e.column.dataField == "ASSET_CODE" || e.column.dataField == "ASSET_NAME"){       
        console.log('PK' , e.data.PK) 
        this.modelProperty.GRID_PK = e.data.PK
        this.$refs.refDynamicDialog.dialogIsShow = true              
      }*/
    },            

    
    async getDataList(p_procedure, p_param = []) {
      let dso = {};

      if (p_param.length == 0) {
        dso = {
          type: "list",
          selpro: p_procedure
        };
      } else {
        dso = {
          type: "list",
          selpro: p_procedure,
          para: p_param
        };
      }

      let result = await this._dsoCall(dso, "select", false);

      if (result) {
        return result;
      } else {
        return [];
      }
    },
     async InnitList() {
      /*const promises = [
      this.modelEval = await this.getDataList("LG_SEL_9551020_EVAL") ,    
      this.modelItemGroup =  await this.getDataList("LG_GET_9551030_ITEM_GROUP") 
      ];*/    

     
      this.modelEval = await this.getDataList("LG_SEL_9551020_EVAL") ,    
      this.modelItemGroup =  await this.getDataList("LG_GET_9551030_ITEM_GROUP")     
      
      
       this.dynamicHeader =  [
          {
            dataField: "CODE",
            caption: this.$t("asset code", "common"),
          },
          {
            dataField: "NAME",
            caption: this.$t("asset name", "common"),
          },
          {
            dataField: "PROD_DATE",
            caption: this.$t("prod_date", "common"),
            dataType:"date"
          }

          
        ]
    this.codeLabel = this.$t("item group")    
   
    },

   async oncallSaveResultM(e)
    {     
    },


   async onSetHeader()
    {
      this.modelFactorName =  await this.getDataList("LG_GET_9551030_FACTOR_NAME" , [this.modelMaster.TLG_PROP_EVA_PERIOD_PK] )           

      let header = [
        {
              dataField: 'ASSET_CODE',
              caption: this.$t('property_id'),
              allowEditing: false
        },
       {
              dataField: 'ASSET_NAME',
              caption: this.$t('property_name'),
              allowEditing: false
        },
        {
                dataField: 'PROD_DATE',
                caption: this.$t('prod_date'),
                allowEditing: false,
                dataType:"date"
        },
        {
          caption: this.$t('total'),
          columns:[
             {
              dataField: 'TT_SCORE',
              caption: this.$t('score'),
              allowEditing: false,
              formatFloat:2
            },
             {
              dataField: 'TT_GRADE',
              caption: this.$t('grade'),
              allowEditing: false
            }
          ]
        }    
      ]     
      for(let i = 1 ; i <= this.modelMaster.GRADE_SEQ ; i++)
      {
        let array_factor = this.modelFactorName.filter(x=>x.TLG_PROP_EVA_PERIOD_PK == this.modelMaster.TLG_PROP_EVA_PERIOD_PK 
         && x.SEQ == i
        )
        let v_name = ''
        if(array_factor.length >0)
        {
            v_name = array_factor[0].FACTOR_NAME
            header.push(
            {
                caption: v_name,
                columns:[
                  {
                    dataField: 'D'+i,
                    caption: this.$t('data'),
                    allowEditing: true,
                    dataType:"number",
                    formatFloat:2
                  },
                  {
                    dataField: 'S'+i,
                    caption: this.$t('grade'),
                    allowEditing: false,
                    formatFloat:2
                  }
                ]
            } 
            )
        }
                
      }
       
      this.header_array =  header
      this.$refs.grdTotal.reRender()      
    }, 
    onrowUpdate(e)
    {
      if(e.data.TLG_PROP_EVA_RESULT_M_PK === null )
      {
        e.data._rowstatus = 'i'
      }
    }   

   
  }
};
</script>

<style scoped>
.clsRequestQty :deep() .v-text-field__slot input {
  color: red;
}
.cssTabs {
  height: 25px;
  width: 100%;
  text-align: "center";
  display: "inline-block";
  font-weight: bold;
  border: 1px;
}
</style>
