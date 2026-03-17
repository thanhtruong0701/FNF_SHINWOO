<template>
  <v-container fluid class="px-0 pt-0" v-resize="onResize">
    <v-row no-gutters>    
      <v-col cols="12" class="pa-2">
        <v-card class="pa-2 py-0" outlined tile>
          <v-row align="center" justify="space-between" no-gutters class="pt-2">
            <v-col cols="12" class="d-flex align-center">              
              <date-control
                type="months"
                :value="modelMaster.EVA_MONTH"
                @returnValue="modelMaster.EVA_MONTH = $event"
                :label="$t('eva_month')"
              />     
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
                    @click="onSearchDaily"
                    :loading="isProcessing"
                  >
                    <v-icon>mdi-magnify</v-icon>
                  </v-btn>                                                                          
            </v-col>
          </v-row>        
        </v-card>
          <v-row>
                <v-col cols="12">      
                  <DataGridView
                    ref="grdData"
                    :header="this.headergrdData"    
                    sel_procedure=""
                    :filter_paras="[]"
                    :is_allow_paste="false"                   
                    @is_process="isProcessing = $event"       
                    :max_height="heightGrid1"                  
                  />       
                </v-col>
        </v-row>
      </v-col>
    </v-row>
   
    <alert-dialog ref="alertDialog" />
     <confirm-dialog
      ref="confirm_dialog"
      @onConfirm="onSave(2)"
    ></confirm-dialog>  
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
import moment from "moment";


export default {
  layout: "default",
  middleware: "user",

  components: {
    "date-picker": DatePicker,
    "date-control": DateControl,
    DataGridView,
    "confirm-dialog": confirmDialog,
    "alert-dialog": AlertDialog
  },

  data: () => ({
    modelSearch: {
      P_MONTH: "",
      P_ITEM_GROUP_PK: "",
      P_ITEM_SEARCH: "",
      P_ASSET_SEARCH: "",
      P_GRADE: ""
    },
    cols_right: 9,
    cols_left: 3,
    item_trans_from_wh: [],
    item_trans_to_wh: [],

    txtTest: "",

    modelMaster: {      
      EVA_MONTH: "",
      STATUS_NM: "",
      CHARGER_NM: "",
      CLOSE_DATE: "",
      STATUS: "",
      PK: "",
      DESCRIPTION: "",
      CHARGER_PK: "",
      APPLY_CRITERIA_YN:false,
      HTYPE:""
    },
    isShowLeft: true,
    selectedRowsDataDetail: [],
    currentSelectedRowKeysDetail: [],
    selectedRowsDataDetail2: [],
    currentSelectedRowKeysDetail2: [],
    selectedRowsDataDetail3: [],
    currentSelectedRowKeysDetail3: [],
    addNewYN: false,
    processData:[],
    headergrdData: [
      {
        dataField: "PROPERTY_ID",
        caption: "PROPERTY_ID",
        allowEditing: false,
      },
      {
        dataField: "PROPERTY_NAME",
        caption: "PROPERTY_NAME",
        allowEditing: false,
      }
     
    ],
    dataGrid:[],
    modelItemGroup:[]

  }),

  computed: {
    user() {
      return this.$store.getters["auth/user"];
    },
    heightGridLeft() {
      switch (this.$vuetify.breakpoint.name) {
        case "lg":
          return this.windowHeight - 170;
          break;
        case "xl":
          return this.windowHeight - 170;
          break;
        default:
          return this.windowHeight - 170;
      }
    },
      heightGrid1()
    {
      return this.windowHeight - 170;
    },
  },

  mounted() {   
    this.InnitList()
  },

  created() {    
  },
  watch: {},

  methods: {
    
    onShowLeft() {
      if (this.isShowLeft) {
        $(".clsLeft").hide();
        this.isShowLeft = false;
        this.cols_right = 12;
      } else {
        $(".clsLeft").show();
        this.isShowLeft = true;
        if (this.windowWidth > 1919) {
          this.cols_left = 3;
          this.cols_right = 9;
        } else {
          this.cols_left = 3;
          this.cols_right = 9;
        }
      }
    },

    async InnitList() {    
      this.modelItemGroup =  await this.getDataList("LG_GET_9551030_ITEM_GROUP")           
   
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

    onSetmodelSearch() {          
      this.modelMaster = {
        EVA_TITLE: "",
        YYYY: moment().format('YYYY'),
        SEQ: "",
        FROM_DT: "",
        TO_DT: "",
        DESCRIPTION: "",
        PK: "",
        _rowstatus: ""
      };
    },

  

    onDelete_Master() {
      this.$refs.confirm_dialog.showConfirm(
        this.$t("do_you_want_to_delete_data"),"warning"
      );
    },
   
    OncellClickGridLeft(e) {    
      this.modelMaster.EVA_MONTH = e.data.EVA_MONTH;
      this.modelMaster.STATUS_NM = e.data.STATUS_NM;
      this.modelMaster.CHARGER_NM = e.data.CHARGER_NM;
      this.modelMaster.CLOSE_DATE = e.data.CLOSE_DATE;
      this.modelMaster.STATUS = e.data.STATUS;
      this.modelMaster.PK = e.data.PK;
      this.modelMaster.DESCRIPTION = e.data.DESCRIPTION;
      this.modelMaster.CHARGER_PK = e.data.CHARGER_PK;
      setTimeout(()=>{
        this.onSearchDaily()
      },200)     
    },
   


  async onCallProcess(p_procedure_name, param , show_msg) {
      const dso = {
        type: "process",
        updpro: p_procedure_name,
        para: param
      };
      const result = await this._dsoCall(dso, "process", false);     
      if (result[0] != 0) {
        if(result)
        {            
          this.processData =  result          
          if(show_msg)
          {
           this.showNotification("success", this.$t("success"), "", 10000);
          }
        }
        return;
      }
    },    

  
async onProcess(p_procedure_name, param) {
      const dso = {
        type: "process",
        updpro: p_procedure_name,
        para: param,
      };
      const result = await this._dsoCall(dso, "process", false);
      if (result[0] != 0) {
        if (result) {
          this.showNotification(
            "success",
            this.$t("success"),
            "",
            10000
          );
        }
        this.processData = result        
        return result;
      }
    },
    async onSearchDaily() {
      try {                    

        this.modelMaster.CHARGER_NM =  this.user.USER_NAME
        this.modelMaster.CHARGER_PK =  this.user.PK    
        this.modelMaster.STATUS = "1"        
        this.modelMaster.PK = ""   

        let dataList = await this.onProcess("LG_SEL_9551032_1", [          
           this.modelMaster.EVA_MONTH,        
           this.modelSearch.P_ITEM_GROUP_PK,  
           this.modelSearch.P_ITEM_SEARCH,  
           this.modelSearch.P_ASSET_SEARCH,
           this.modelSearch.P_GRADE
        ]);    
        let dataJson=[]
        let objJson={}
        let col1 = ""
        let col2 = ""
        let col3 = ""
        let ASSET_CODE_OLD = "" 
        let FLAG = "N"  
        let key = ""    
        let headerElement=[{
          name:""
        }]    
        let headerElement2=[{
          name:""
        }]   
        let obj_p = {}
        let obj_t = {}
        let header_obj =[             
              {
                dataField: "ASSET_CODE",
                caption: this.$t("property_id"),
                allowEditing: false
              },
             {
                dataField: "ASSET_NAME",
                caption: this.$t("property_name"),
                allowEditing: false
              },
             {
               caption:this.$t("total"),
               columns:[
                          {
                            dataField: "DATA_QTY_TOTAL",
                            caption: this.$t("score"),
                            allowEditing: false,
                            dataType: 'number',
                            formatFloat: 2
                          },
                          {
                            dataField: "GRADE_TOTAL",
                            caption: this.$t("grade"),
                            allowEditing: false
                          }
               ]
             }
          ]     
        dataList.forEach((element) => { 
          this.modelMaster.PK = element.TLG_PROP_EVA_PERIOD_V2_PK
          FLAG = "N"
          if(ASSET_CODE_OLD != element.ASSET_CODE && ASSET_CODE_OLD != "")   
          {                                    
            dataJson.push(objJson)              
            objJson={}                                  

            FLAG = "Y"               
          }    
         objJson.ASSET_CODE= element.ASSET_CODE   
         objJson.ASSET_NAME= element.ASSET_NAME
         objJson.HTYPE_NM= element.HTYPE_NM
         objJson.DATA_QTY_TOTAL= element.DATA_QTY_TOTAL
         objJson.GRADE_TOTAL= element.GRADE_TOTAL



         col1 =  "DATA_QTY"  + element.ORD + element.HTYPE
         col2 =  "GRADE"  + element.ORD+ element.HTYPE
         col3 =  "PK"  + element.ORD+ element.HTYPE

         objJson[col1]= element.DATA_QTY
         objJson[col2]= element.GRADE
         objJson[col3]= element.TLG_PROP_EVA_PERIOD_D_V2_PK


        if(headerElement.filter(item=>item.name==element.HTYPE_NM).length==0  )   
        {
        
            headerElement.push({
              name:element.HTYPE_NM
            })

            if(headerElement2.filter(item=>item.name==element.HTYPE).length==0  )   
            {
              
              if(Object.keys(obj_p).length != 0)
              {
                header_obj.push(obj_p)
              }
              
               headerElement2.push({
                name:element.HTYPE
              })   
                obj_p ={             
                    caption: element.HTYPE,
                      columns:[
                      {
                        caption: element.HTYPE_NM  ,
                        columns:[
                        {
                            dataField: col1,
                            caption: this.$t("data_qty"),
                            allowEditing: true,
                            dataType: 'number',
                            formatFloat: 1
                          },
                          {
                            dataField: col2,
                            caption: this.$t("grade"),
                            allowEditing: false,
                            dataType: 'number',
                            formatFloat:1
                          }
                        ]
                      }
                      ]        
                                      
                    }              
            }
            else{
              obj_t = {
                        caption: element.HTYPE_NM  ,
                        columns:[
                        {
                            dataField: col1,
                            caption: this.$t("data_qty"),
                            allowEditing: true,
                            dataType: 'number',
                            formatFloat: 1
                          },
                          {
                            dataField: col2,
                            caption: this.$t("grade"),
                            allowEditing: false,
                            dataType: 'number',
                            formatFloat:1
                          }
                        ]
                      }
              obj_p.columns.push(obj_t);                           
            }
                                               
            
                                                     
        }      
         key = element.HTYPE_NM  
         ASSET_CODE_OLD = element.ASSET_CODE
        })
        if(FLAG == "N")
        {
          header_obj.push(obj_p)
           dataJson.push(objJson)                                          
        }   
              setTimeout(() => {
               this.dataGrid =dataJson
               this.headergrdData = header_obj
               this.$refs.grdData.setDataSource(this.dataGrid)              
             },500)                        

      } catch (err) {
        console.log(err);
      }
      
    },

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
