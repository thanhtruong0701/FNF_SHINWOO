<template>
  <v-container fluid class="px-0 pt-0" v-resize="onResize">
    <v-row no-gutters>
      <v-col :md="cols_left" class="clsLeft pa-2">
        <v-row align="center" justify="space-between" no-gutters>
          <v-col md="12" class="pa-1">
            <v-card class="pa-2 py-0" tile>
              <v-row align="center" justify="space-between" no-gutters>
                <v-col md="12" sm="12" class="d-flex align-center">
                  <date-control
                    type="years"
                    :value="modelSearch.P_YYYY"
                    @returnValue="modelSearch.P_YYYY = $event"
                    :loading="isProcessing"
                    :label="$t('eva_year')"
                  />
                  <v-btn
                    icon
                    tile
                    :color="currentTheme"
                    :disabled="isProcessing"
                    @click="onSearchLeft"
                    :loading="isProcessing"
                  >
                    <v-icon>mdi-magnify</v-icon>
                  </v-btn>
                </v-col>
              </v-row>
            </v-card>
          </v-col>
        </v-row>
        <DataGridView
          ref="grdLeft"
          :header="[
            {
              dataField: 'EVA_MONTH',
              caption: this.$t('eva_month'),
              allowEditing: false,
              dataType:'month'
            },
            {
              dataField: 'STATUS_NM',
              caption: this.$t('status_nm'),
              allowEditing: false
            },
            {
              dataField: 'CHARGER_NM',
              caption: this.$t('charger_nm'),
              allowEditing: false
            },
            {
              dataField: 'CLOSE_DATE',
              caption: this.$t('close_date'),
              allowEditing: false,
              dataType:'date'
            }
          ]"
          sel_procedure="lg_sel_9551011_1"
          select_mode="Single"
          :auto_load="false"
          :max_height="heightGridLeft"
          :filter_paras="[this.modelSearch.P_YYYY]"         
          @cellClick="OncellClickGridLeft"
        />
      </v-col>
      <v-col :md="cols_right" class="pa-2">
        <v-card class="pa-2 py-0" outlined tile>
          <v-row align="center" justify="space-between" no-gutters class="pt-2">
            <v-col cols="12" class="d-flex align-center">
               <v-btn
                class="ma-1 pr-1"
                icon
                tile
                color="success"
                @click="onShowLeft"                
              >
                <v-icon>{{
                  this.isShowLeft == true
                    ? "mdi-arrow-left-thick"
                    : "mdi-arrow-right-thick"
                }}</v-icon>
              </v-btn>           
              <date-control
                type="months"
                :value="modelMaster.EVA_MONTH"
                @returnValue="modelMaster.EVA_MONTH = $event"
                :label="$t('eva_month')"
              />

                <v-checkbox
                    dense
                    hide-details
                    class="mt-0"
                    :color="currentTheme"
                    :label="$t('apply_criteria_system')"
                    v-model="modelMaster.APPLY_CRITERIA_YN"
                  />
                                                      
              <v-tooltip bottom>
                <template v-slot:activator="{ on }">
                  <v-btn
                    icon
                    tile
                    :color="currentTheme"
                    :disabled="onDisable(1)"
                    @click="onSave(1)"
                    v-on="on"
                    :loading="isProcessing"
                  >
                    <v-icon>mdi-content-save</v-icon>
                  </v-btn>
                </template>
                <span>{{ $t("save") }}</span>
              </v-tooltip>
               <v-tooltip bottom>
                <template v-slot:activator="{ on }">
                  <v-btn
                    icon
                    tile
                    :disabled="onDisable(4)"
                     @click="onSave(2)"
                    v-on="on"
                    color="success"
                    :loading="isProcessing"
                  >
                    <v-icon>mdi-cog</v-icon>
                  </v-btn>
                </template>
                <span>{{ $t("load_data") }}</span>
              </v-tooltip>
               <v-tooltip bottom>
                <template v-slot:activator="{ on }">
                  <v-btn
                    icon
                    tile
                    :disabled="onDisable(5)"
                    @click="onSave(3)"
                    v-on="on"
                    color="error"
                    :loading="isProcessing"
                  >
                    <v-icon>mdi-delete</v-icon>
                  </v-btn>
                </template>
                <span>{{ $t("release_data") }}</span>
              </v-tooltip>
              <v-tooltip bottom>
                <template v-slot:activator="{ on }">
                  <v-btn
                    icon
                    tile
                    :disabled="onDisable(2)"
                    @click="onSave(4)"
                    v-on="on"
                    color="success"
                    :loading="isProcessing"
                  >
                    <v-icon>mdi-check-circle</v-icon>
                  </v-btn>
                </template>
                <span>{{ $t("comfirm") }}</span>
              </v-tooltip>
              <v-tooltip bottom>
                <template v-slot:activator="{ on }">
                  <v-btn
                    icon
                    tile
                    :disabled="onDisable(3)"
                    @click="onSave(5)"
                    v-on="on"
                    color="error"
                    :loading="isProcessing"
                  >
                    <v-icon>mdi-cancel</v-icon>
                  </v-btn>
                </template>
                <span>{{ $t("unconfirm") }}</span>
              </v-tooltip>              
              
            </v-col>
          </v-row>
          <v-row align="center" justify="space-between" no-gutters class="pt-2">
            <v-col md="12" class="d-flex align-center">
              <v-textarea
                :label="$t('description')"
                rows="1"
                auto-grow
                clearable
                v-model="modelMaster.DESCRIPTION"
              ></v-textarea>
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
      P_YYYY: "",
    },
    cols_right: 9,
    cols_left: 3,        
    modelMaster: {     
      EVA_MONTH: "",
      STATUS_NM: "",
      CHARGER_NM: "",
      CLOSE_DATE: "",
      STATUS: "",
      PK: "",
      DESCRIPTION: "",
      CHARGER_PK: "",
      APPLY_CRITERIA_YN:true,
      HTYPE:"CRITERIA"
    },
    isShowLeft: true,    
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
      },
    ],
    dataGrid:[],
    CURRENT_MOTNH:""
  }),

  computed: {
    user() {
      return this.$store.getters["auth/user"];
    },
    heightGridLeft() {
      return this.windowHeight - 170
    },
    heightGrid1()
    {
      return -1
    },
  },

  mounted() {   
   
  },

  created() {    
  },
  watch: {

    "modelMaster.EVA_MONTH"(value)
    {     
      if(this.CURRENT_MOTNH != value) 
      {      
      this.modelMaster.STATUS_NM = ""
      this.modelMaster.CHARGER_NM = ""
      this.modelMaster.CLOSE_DATE = ""
      this.modelMaster.STATUS = ""
      this.modelMaster.PK =""
      this.modelMaster.DESCRIPTION = ""
      this.modelMaster.CHARGER_PK =""
      }
    },
    "modelMaster.PK"(value)
    {
      this.onSearchDaily() 
    }
  },

  methods: {
    onSearchLeft() {
      this.$refs.grdLeft.loadData();
    },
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

  async  onSave(pos)
    {
      let action = "" 
      let result = ""  
      switch(pos)
      {
        case 1:  /*save*/           
       if (this.modelMaster.PK == "") {
          action = "i";
        } else {
          action = "u";
        }  
        this.modelMaster.CHARGER_NM =  this.user.USER_NAME
        this.modelMaster.CHARGER_PK =  this.user.PK     
        this.modelMaster.STATUS = '1'           
          result  = await this.onProcess("LG_UPD_9551011_2", [
           action,
           this.modelMaster.EVA_MONTH,
           this.modelMaster.STATUS_NM,
           this.modelMaster.CHARGER_NM,           
           this.modelMaster.CLOSE_DATE,
           this.modelMaster.STATUS,
           this.modelMaster.PK,
           this.modelMaster.DESCRIPTION,
           this.modelMaster.CHARGER_PK,
           this.modelMaster.APPLY_CRITERIA_YN ? "Y" : "N",   
           this.modelMaster.HTYPE   
        ]).then((value)=>{                         
          if(value.length >0)
          {
            this.modelMaster.PK = value[0].PK
          }                                 
        }); 

        break;
        case 2:  /*load*/          
        action = "p"   
        this.modelMaster.CHARGER_NM =  this.user.USER_NAME
        this.modelMaster.CHARGER_PK =  this.user.PK           
      
         result  = await this.onProcess("LG_UPD_9551011_2", [
           action,
           this.modelMaster.EVA_MONTH,
           this.modelMaster.STATUS_NM,
           this.modelMaster.CHARGER_NM,           
           this.modelMaster.CLOSE_DATE,
           this.modelMaster.STATUS,
           this.modelMaster.PK,
           this.modelMaster.DESCRIPTION,
           this.modelMaster.CHARGER_PK,
           this.modelMaster.APPLY_CRITERIA_YN ? "Y" : "N",  
           this.modelMaster.HTYPE  
        ]).then((value)=>{                               
          if(value)
          {
            this.modelMaster.PK = value[0].PK
            this.onSearchLeft()   
           // this.onSearchDaily() 
          }                                  
        }); 
        break;   
       case 3:  /*release*/          
        action = "d"          

      this.modelMaster.CHARGER_NM =  this.user.USER_NAME
      this.modelMaster.CHARGER_PK =  this.user.PK  

       result  = await this.onProcess("LG_UPD_9551011_2", [
           action,
           this.modelMaster.EVA_MONTH,
           this.modelMaster.STATUS_NM,
           this.modelMaster.CHARGER_NM,           
           this.modelMaster.CLOSE_DATE,
           this.modelMaster.STATUS,
           this.modelMaster.PK,
           this.modelMaster.DESCRIPTION,
           this.modelMaster.CHARGER_PK,
           this.modelMaster.APPLY_CRITERIA_YN ? "Y" : "N",    
           this.modelMaster.HTYPE
        ]).then((value)=>{
           this.modelMaster.EVA_MONTH = ""
           this.modelMaster.STATUS_NM = ""
           this.modelMaster.CHARGER_NM = ""        
           this.modelMaster.CLOSE_DATE = ""
           this.modelMaster.STATUS = "1"
           this.modelMaster.PK = ""
           this.modelMaster.DESCRIPTION = ""
           this.modelMaster.CHARGER_PK = ""
           this.modelMaster.APPLY_CRITERIA_YN = true
          this.onSearchLeft()     
           this.$refs.grdData.Clear() 
        });     
             
        break;     
       case 4:  /*confirm*/          
        action = "c"   
        this.modelMaster.CHARGER_NM =  this.user.USER_NAME
        this.modelMaster.CHARGER_PK =  this.user.PK   
        this.modelMaster.STATUS = "3"    
        result  = await this.onProcess("LG_UPD_9551011_2", [
           action,
           this.modelMaster.EVA_MONTH,
           this.modelMaster.STATUS_NM,
           this.modelMaster.CHARGER_NM,           
           this.modelMaster.CLOSE_DATE,
           this.modelMaster.STATUS,
           this.modelMaster.PK,
           this.modelMaster.DESCRIPTION,
           this.modelMaster.CHARGER_PK,
           this.modelMaster.APPLY_CRITERIA_YN ? "Y" : "N",    
           this.modelMaster.HTYPE
        ]).then((value)=>{         
          this.onSearchLeft()              
        });         
        break;     
      case 5:  /*unconfirm*/          
        action = "un"   
        this.modelMaster.CHARGER_NM =  this.user.USER_NAME
        this.modelMaster.CHARGER_PK =  this.user.PK    
        this.modelMaster.STATUS = "4" 
        result  = await this.onProcess("LG_UPD_9551011_2", [
           action,
           this.modelMaster.EVA_MONTH,
           this.modelMaster.STATUS_NM,
           this.modelMaster.CHARGER_NM,           
           this.modelMaster.CLOSE_DATE,
           this.modelMaster.STATUS,
           this.modelMaster.PK,
           this.modelMaster.DESCRIPTION,
           this.modelMaster.CHARGER_PK,
           this.modelMaster.APPLY_CRITERIA_YN ? "Y" : "N",    
           this.modelMaster.HTYPE
        ]).then((value)=>{         
          this.onSearchLeft()              
        });                   
        break;                           
      
      }
    },
   
    OncellClickGridLeft(e) {           
      setTimeout(()=>{
      this.modelMaster.EVA_MONTH = e.data.EVA_MONTH;
      this.modelMaster.STATUS_NM = e.data.STATUS_NM;
      this.modelMaster.CHARGER_NM = e.data.CHARGER_NM;
      this.modelMaster.CLOSE_DATE = e.data.CLOSE_DATE;
      this.modelMaster.STATUS = e.data.STATUS;
      this.modelMaster.PK = e.data.PK;
      this.modelMaster.DESCRIPTION = e.data.DESCRIPTION;
      this.modelMaster.CHARGER_PK = e.data.CHARGER_PK; 
      this.CURRENT_MOTNH =  e.data.EVA_MONTH;      
        this.onSearchDaily()
      },500)  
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

  
async onProcess(p_procedure_name, param,show_msg =true) {
      const dso = {
        type: "process",
        updpro: p_procedure_name,
        para: param,
      };
      const result = await this._dsoCall(dso, "process", false);
      if (result[0] != 0) {
        if (result) {
          if(show_msg)
          {
           this.showNotification("success", this.$t("success"), "", 10000);
          }
        }        
        return result;
      }
    },
    async onSearchDaily() {
      try {                    

        let dataList = await this.onProcess("LG_SEL_9551011_3", [
           this.modelMaster.PK
        ],false);    
        let dataJson=[]
        let objJson={}
        let col1 = ""
        let col2 = ""
        let ASSET_CODE_OLD = "" 
        let FLAG = "N"  
        let key = ""    
        let headerElement=[{
          name:""
        }]    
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
              }
          ]     
        dataList.forEach((element) => { 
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

         col1 =  "DATA_QTY"  + element.ORD
         col2 =  "GRADE"  + element.ORD
         objJson[col1]= element.DATA_QTY
         objJson[col2]= element.GRADE

        if(headerElement.filter(item=>item.name==element.HTYPE_NM).length==0  )   
        {
            headerElement.push({
              name:element.HTYPE_NM
            })
            header_obj.push(
              {
                          caption: element.HTYPE_NM  ,
                          columns: [
                            {
                              dataField: col1,
                              caption: this.$t("data_qty"),
                              allowEditing: false,
                              dataType: 'number',
                              formatFloat: 2
                            },
                            {
                              dataField: col2,
                              caption: this.$t("grade"),
                              allowEditing: false,
                              dataType: 'number',
                              formatFloat:2
                            }
                    ]
                }              
              )        
        }
         key = element.HTYPE_NM  
         ASSET_CODE_OLD = element.ASSET_CODE
        })
        if(FLAG == "N")
        {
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

    onDisable(pos)
    {
      switch(pos)
      {
        case 1: /*save*/
        if(this.modelMaster.STATUS == "2" , this.modelMaster.STATUS == "3")
        {
          return true
        }
        return false
        break; 
        case 2: /*confirm*/
        if(this.modelMaster.STATUS == "3")
        {
          return true
        }
        return false
        break;
        case 3: /*unconfirm*/
        if(this.modelMaster.STATUS != "3")
        {
          return true
        }
        return false
        break;  
        case 4: /*load data*/
        if(this.modelMaster.STATUS != "" || this.modelMaster.STATUS == "3")
        {
          return true
        }
        return false
        break;     
        case 5: /*release data*/
        if(this.modelMaster.STATUS == "3")
        {
          return true
        }
        return false
        break;           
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
