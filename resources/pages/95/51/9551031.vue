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
              <v-tooltip bottom>
                <template v-slot:activator="{ on }">
                  <v-btn
                    icon
                    tile
                    :color="currentTheme"
                    :disabled="isProcessing"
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
                    :disabled="isProcessing"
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
      /*EVA_TITLE: "",
      YYYY: "",
      SEQ: "",
      FROM_DT: "",
      TO_DT: "",
      DESCRIPTION: "",
      _rowstatus: "",
      */
      EVA_MONTH: "",
      STATUS_NM: "",
      CHARGER_NM: "",
      CLOSE_DATE: "",
      STATUS: "",
      PK: "",
      DESCRIPTION: "",
      CHARGER_PK: "",
      APPLY_CRITERIA_YN:false,
      HTYPE:"MANUAL"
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
      },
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


  async  onSave(pos)
    {
      let action = "" 
      let result = ""  
      let rows = 0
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
              
        let objUpd = {}        
        setTimeout(()=>{

           this.$refs.grdData.getDataGridViewControl().saveEditData().then(()=>{
this.$refs.grdData.getDataSource().filter(item => item._rowstatus == "u" || item._rowstatus == "d" ).forEach((element)=>{         
          for(let i = 1 ; i < 21 ;i++)
          {
            let col1 = "PK"+i
            let col2 = "DATA_QTY"+i

            objUpd[col1] = element[col1]?element[col1]:""
            objUpd[col2] = element[col2]?element[col2]:""
          }
          rows++
          action= "u"     
          result  =  this.onProcess("LG_UPD_9551031_3", [
           action,
           objUpd.PK1,
           objUpd.DATA_QTY1,
           objUpd.PK2,
           objUpd.DATA_QTY2,
           objUpd.PK3,
           objUpd.DATA_QTY3,
           objUpd.PK4,
           objUpd.DATA_QTY4,
           objUpd.PK5,
           objUpd.DATA_QTY5,
           objUpd.PK6,
           objUpd.DATA_QTY6,
           objUpd.PK7,
           objUpd.DATA_QTY7,
           objUpd.PK8,
           objUpd.DATA_QTY8,
           objUpd.PK9,
           objUpd.DATA_QTY9,
           objUpd.PK10,
           objUpd.DATA_QTY10,
           objUpd.PK11,
           objUpd.DATA_QTY11,
           objUpd.PK12,
           objUpd.DATA_QTY12,
           objUpd.PK13,
           objUpd.DATA_QTY13,
           objUpd.PK14,
           objUpd.DATA_QTY14,
           objUpd.PK15,
           objUpd.DATA_QTY15,
           objUpd.PK16,
           objUpd.DATA_QTY16,
           objUpd.PK17,
           objUpd.DATA_QTY17,
           objUpd.PK18,
           objUpd.DATA_QTY18,
           objUpd.PK19,
           objUpd.DATA_QTY19,
           objUpd.PK20,
           objUpd.DATA_QTY20                                                                                                                                                                                                                
        ],false)
        })
        })       

          console.log("LTNL T " , rows)
          console.log("LTNL TT " , this.$refs.grdData.getDataSource().filter(item => item._rowstatus == "u" || item._rowstatus == "d" ).length)

        if(rows == this.$refs.grdData.getDataSource().filter(item => item._rowstatus == "u" || item._rowstatus == "d" ).length)
        {
             setTimeout(()=>{
              this.onSearchDaily()
            },200)
        }      

        },500)
         
        break;   
        case 2:  /*delete master*/           
              if (this.modelMaster.PK == "") {
                return
                } else {
                  action = "d";
                }  
                this.modelMaster.CHARGER_NM =  this.user.USER_NAME
                this.modelMaster.CHARGER_PK =  this.user.PK     
                this.modelMaster.STATUS = '1'           

                  result  = await  this.onProcess("LG_UPD_9551031_2", [
                  action,
                  '',
                  this.modelMaster.PK,
                  '',
                  '',
                  '',
                  '',
                  '',
                  '',
                  '',
                  ''                                                                                                                                                                                                             
                ]).then((value)=>{
                  this.$refs.grdData.Clear()
                });             
        break;              
       case 3:  /*release*/          
          this.$refs.confirm_dialog.showConfirm(
            this.$t("do_you_want_to_delete_this_month_data"),
              "warning"
          );             
        break;     
                               
      
      }
    },

    onSelectionChangedLeft(e) {
      this.selectedRowsData = e.selectedRowsData;
      this.currentSelectedRowKeys = e.currentSelectedRowKeys;
    },

    onSelectionChangedgrdDetail(e) {
      this.selectedRowsDataDetail = e.selectedRowsData;
      this.currentSelectedRowKeysDetail = e.currentSelectedRowKeys;
    },
    onSelectionChangedgrdDetail2(e) {
      this.selectedRowsDataDetail2 = e.selectedRowsData;
      this.currentSelectedRowKeysDetail2 = e.currentSelectedRowKeys;
    },
    onSelectionChangedgrdDetail3(e) {
      this.selectedRowsDataDetail3 = e.selectedRowsData;
      this.currentSelectedRowKeysDetail3 = e.currentSelectedRowKeys;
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
     // this.onUpdMaster("select");
    },
    OncellClickGridLeftgrdDetail(e) {},
    OncellClickGridLeftgrdDetail2(e) {},
    OncellClickGridLeftgrdDetail3(e) {},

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

        let dataList = await this.onProcess("LG_SEL_9551031_3", [          
           this.modelMaster.EVA_MONTH,
           this.modelMaster.STATUS_NM,
           this.modelMaster.CHARGER_NM,           
           this.modelMaster.CLOSE_DATE,
           this.modelMaster.STATUS,
           this.modelMaster.PK,
           this.modelMaster.DESCRIPTION,
           this.modelMaster.CHARGER_PK,
           this.modelMaster.APPLY_CRITERIA_YN ? "Y" : "N",  
           this.modelMaster.HTYPE,
           this.modelSearch.P_ITEM_GROUP_PK,  
           this.modelSearch.P_ITEM_SEARCH,  
           this.modelSearch.P_ASSET_SEARCH,
           this.modelSearch.P_GRADE
        ],false);    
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


         col1 =  "DATA_QTY"  + element.ORD
         col2 =  "GRADE"  + element.ORD
         col3 =  "PK"  + element.ORD

         objJson[col1]= element.DATA_QTY
         objJson[col2]= element.GRADE
         objJson[col3]= element.TLG_PROP_EVA_PERIOD_D_V2_PK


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
