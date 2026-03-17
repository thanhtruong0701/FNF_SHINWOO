<template>
  <v-container fluid class="pa-0" v-resize="onResize">
    <v-row no-gutters class="pa-2">
      <v-col cols="12">
          <v-row dense justify="start">
            <v-col cols="3">
              <v-select
                dense
                hide-details
                item-value="PK"
                item-text="TEXT"
                :label="$t('company')"
                :items="companyList"
                v-model="selectedCompany"
              ></v-select>
            </v-col>
            <v-col cols="2">
              <v-text-field clearable dense readonly hide-details :label="$t('group_code')" v-model="txtIndependentCode"  @dblclick="openAccDialog"></v-text-field>
              <v-text-field clearable dense readonly hide-details :label="$t('group_code')" v-model="txtIndependentPK"      v-show="false"></v-text-field>
              <v-text-field clearable dense readonly hide-details :label="$t('group_code')" v-model="txtIndependentLName"   v-show="false"></v-text-field>
              <v-text-field clearable dense readonly hide-details :label="$t('group_code')" v-model="txtIndependentFName"   v-show="false"></v-text-field>
              <v-text-field clearable dense readonly hide-details :label="$t('group_code')" v-model="txtIndependentKName"   v-show="false"></v-text-field>
            </v-col>
             <v-col cols="2">
               <v-text-field clearable dense hide-details :label="$t('flex_code')" v-model="txtFlexGroup" ></v-text-field>
             </v-col>
            <v-col cols="2">
              <v-select
                dense
                hide-details
                item-value="CODE"
                item-text="NAME"
                :label="$t('flex_group')"
                :items="flexCodeList"
                v-model="listFlexCode"
                @change="onSearch"
              ></v-select>
            </v-col>
            <v-col cols="3">
              <v-btn
                icon
                tile
                :color="currentTheme"
                :disabled="isProcessing"
                @click="onSearch"
              >
                <v-icon>mdi-magnify</v-icon>
              </v-btn>
              <v-btn
                icon
                tile
                color="success"
                :disabled="isProcessing"
                @click="onAdd"
              >
                <v-icon>mdi-plus-thick</v-icon>
              </v-btn>
              <v-btn
                v-show="false"
                icon
                depressed
                tile
                color="error"
                :disabled="isProcessing"
                @click="onDelete"
              >
                <v-icon>{{
                  selectionMode === "none"
                    ? "mdi-delete-outline"
                    : "mdi-delete-empty"
                }}</v-icon>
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
                  <v-btn icon tile v-on="on" :color="currentTheme" :disabled="isProcessing" @click="onExcel">
                    <v-icon>mdi-file-excel</v-icon>
                  </v-btn>
                </template>
                <span>{{ $t('excel') }}</span>                                                
              </v-tooltip>                      
            </v-col>
          </v-row>
          <v-row dense justify="start">
            <v-col cols="12">
              <DataGirdView ref="gridData"
              :header="[
                { dataField: 'PK', caption: this.$t('pk'),  visible:false , allowEditing: true },
                { dataField: 'FLEX_VALUE',  caption: this.$t('flex_value') , allowEditing: true},
                { dataField: 'FLEX_NM',  caption: this.$t('flex_nm') , allowEditing: true},
                { dataField: 'FLEX_LNM',  caption: this.$t('flex_lnm') , allowEditing: true},
                { dataField: 'FLEX_FNM',  caption: this.$t('flex_fnm') , allowEditing: true},
                { dataField: 'PARENT_FLEX_VALUE', caption: this.$t('parent_flex_value') , allowEditing: true },
                { dataField: 'STVAS_NM',  caption: this.$t('stvas_nm') , allowEditing: true },
                { dataField: 'STVAS_LNM',  caption: this.$t('stvas_lnm') , allowEditing: true },
                { dataField: 'STVAS_FNM',  caption: this.$t('stvas_fnm') , allowEditing: true },
                { dataField: 'REMARK',  caption: this.$t('remark') , allowEditing: true},
                { dataField: 'TABLE_NM',  caption: this.$t('table_nm') , allowEditing: true},
                { dataField: 'TCO_COMPANY_PK',  caption: this.$t('tco_company_pk') , allowEditing: true,visible:false},
                { dataField: 'AUTO_YN',  caption: this.$t('auto_yn') , allowEditing: true,dataType:'checkbox'},
                { dataField: 'ACTIVE_YN',  caption: this.$t('active_yn') , allowEditing: true,dataType:'checkbox'}
                ]"
              sel_procedure ="AC_SEL_6015025_FLEXCODE"
              upd_procedure ="AC_UPD_6015025_FLEXCODE"
              :struct_obj ="['PK', 'PARENT_FLEX_VALUE','STVAS_NM', 'STVAS_LNM', 'STVAS_FNM', 'FLEX_VALUE', 'FLEX_NM','FLEX_LNM','FLEX_FNM','REMARK','TABLE_NM','TCO_COMPANY_PK','AUTO_YN','ACTIVE_YN']"
              select_mode ="MultipleHideBox"
              :update_paras ="['PK', 'PARENT_FLEX_VALUE','STVAS_NM', 'STVAS_LNM', 'STVAS_FNM', 'FLEX_VALUE', 'FLEX_NM','FLEX_LNM','FLEX_FNM','REMARK','TABLE_NM','TCO_COMPANY_PK','AUTO_YN','ACTIVE_YN']"
              :paste_cols   ="['PK', 'PARENT_FLEX_VALUE','STVAS_NM', 'STVAS_LNM', 'STVAS_FNM', 'FLEX_VALUE', 'FLEX_NM','FLEX_LNM','FLEX_FNM','REMARK','TABLE_NM','TCO_COMPANY_PK','AUTO_YN','ACTIVE_YN']"
              :auto_load="false"
              :default_value  ="{TCO_COMPANY_PK:this.selectedCompany}"
              :filter_paras="[this.selectedCompany, this.txtIndependentCode, this.txtFlexGroup,this.listFlexCode]"
              :max_height="limitHeight"
              @onSelectionChanged ="selectionGrid"  
              @onRowPrepared ="onFillBackgroundAccCodeInq"
              @callSaveResult="afterSave"
              :filterRow="true"
                /> 
            </v-col>
          </v-row>
      </v-col>
    </v-row>
    <account-dialog
      ref="accountDialog"
      @returnAccountInfo="getAccCodeItem" :TCO_COMPANY_PK=this.selectedCompany :sel_pro="storeProcedure"
    ></account-dialog>
    <delete-dialog
      ref="deleteAccCodeInq"
      :deleteProps="deleteProps"
      @returnDeletedItem="removeAccCodeInq"
    ></delete-dialog>
    <delete-dialog
      ref="deleteDialog3"
      :deleteProps="deleteProps3"
      @returnDeletedItem="removeDeletedItem3"
    ></delete-dialog>
    <dynamic-dialog
      ref="refDynamicDialog"
      :companyPK="getUser.TCO_COMPANY_PK"
      :header="dynamicHeader"
      :codeLabel="codeLabel"
      :nameLabel="nameLabel"
      :dialogTitle="dialogTitle"
      :procedure="procedure"
      :moreParas="moreParas"
      :autoSearch="autoSearch"
      :multiSelectMode="multiSelectMode"
      @returnData="callBackDynamicDialog"
      :filterRow="true"
    ></dynamic-dialog> 
  </v-container>
</template>
<script>
import CellGridCheckbox from "@/components/table/CellGridCheckbox";
import DeleteDialog from "@/components/dialog/DeleteDialog.vue";
import AccountDialog from "@/components/dialog/AccountGetSPDialog.vue";
import ItemAccountDialog from "@/components/dialog/ItemAccountDialog.vue";
import DatePicker from "@/components/control/DatePicker.vue";
import DataGirdView from '@/components/control/DataGridView.vue';

export default {
  layout: "default",
  middleware: "user",

  components: {
    CellGridCheckbox,
    "account-dialog": AccountDialog,
    "delete-dialog": DeleteDialog,
    "itemaccount-dialog": ItemAccountDialog,
    "date-picker": DatePicker,
    DataGirdView,
    DynamicDialog: () => import("@/components/dialog/DynamicDialog")
  },

  data: () => ({

    //account dialog
    accountDialog: false,
    itemAccountDialog: false,

    // searched fields
    date: "",
    menu: false,
    selectedCompany: "",
    accCode: "",
    selectedAccNode: [],
    active: [],
    txtIndependentCode:"",
    txtIndependentPK:"",
    txtIndependentLName:"",
    txtIndependentFName:"",
    txtIndependentKName:"",

    //data source
    companyList: [],

    //data source grids
    listItemAcc: [],
    listGrid: [],
    listGridTab3: [],

    //selected tab Parent
    tab: "",

    //select tab Sub
    tabSub: "",

    //render treeview
    isRendering: false,

    //Processing button
    isProcessing: false,

    //Selection mode
    selectionMode: "single",

    //Models
    accPK: "",
    accountCodeDtl: [],
    upperAccCode: "",
    upperAccName: "",
    upperAccPK: "",
    chkActive: true,
    accCode2: "",
    accName2: "",
    selectedAccCodeInqKeys: [],
    cbo_ReportExcel: [],
    flexCodeList:[],
    listFlexCode:"1",

    //Delete Dialog
    deleteProps: [],
    deleteProps3: [],
    bookCcy: "VND",
    storeProcedure:"",
    dynamicHeader: [],
    codeLabel: "",
    nameLabel: "",
    dialogTitle: "",
    procedure: "",
    moreParas: null,
    autoSearch: false,
    multiSelectMode:false,
    txtFlexGroup:"",
    txtDataFile:""
  }),

  created() {
    this.getCompanyList();
  },

  computed: {
    getUser: function() {
      return this.$store.getters["auth/user"];
    },
    limitHeight() {
      return this.windowHeight - 160;
    }
  },

  mounted() {
    const user = this.getUser;

    this.selectedCompany = user.TCO_COMPANY_PK;
  },

  methods: {

    selectionGridTab3() {
      //let i = 1;
    },
    afterSave(data){
       if(data)
       {
          this.showNotification('success', this.$t('alert'), 'UPDATE_SUSCESS');
          this.$refs.gridData.loadData();
       }   
     },
 
    async onExcel(){
      const cbo_ReportExcel =  await this._getCommonCode('ACRPT01', this.selectedCompany);  
      var company_info = this.companyList.find(x => x.PK == this.selectedCompany);
      var report_info = cbo_ReportExcel.find(x => x.CODE == "6015017");
       if(report_info.VAL1 == "" || report_info.VAL1 == "null" || report_info.VAL1 == null || report_info.VAL1 == undefined)
        { 
              var MSG_ERR = "PLS_REGISTER_REPORT_ID_WITH_COMONCODE_" + "ACRPT01";
              this.$refs.alertDialog.showAlert("error", "Error", MSG_ERR );
              return;
        }
      
       var param =  
          [
              {   P_RPT_ID: report_info.VAL1, P_RPT_URL: report_info.VAL2, P_RPT_FILE: report_info.VAL3,
              P_COMP_ID: company_info.PARTNER_ID, P_COMP_NM: company_info.TEXT, P_COMP_TAX: company_info.TAX_CODE, P_COMP_ADD: company_info.ADDR1, 
                  P_COMPANY: this.selectedCompany, P_ACC_CODE: this.accCode2, P_ACC_NAME: this.accName2
              }
          ];
           var file_nm = 'RPT'+"_"+report_info.CODE+"_"+this.getUser.USER_ID+".xlsx";
           var url_path = "/report/"+  report_info.VAL1 + "/" + report_info.VAL3;
         
            try 
            {  
              const result = await this.$axios.$get(url_path, { responseType : "blob", params: {para: param}});  
              if (result) 
              {  
                  this._ExcelSaveAs(result, file_nm); 
              }
              else 
              { 
                  this.showNotification( "danger", this.$t("fail_to_export_report"), "", 4000 );
              }
          }  
          catch (e) 
          { 
              this.showNotification("danger", e.message, "", 4000);
          }
      },
    //***************************************Tab Account Code VAS-IFRS********************************************* */

    onRowPreparedAccCodeIFRS(e) {
      if (e.rowType == "data") {
        if (e.data.AC_LEVEL === "1") {
          e.rowElement.style.backgroundColor = "#E9967A";
        } else if (e.data.LEAF_YN === "N") {
          e.rowElement.style.backgroundColor = "#00FF87";
        }
      }
    },
    removeDeletedItem3() {
      //let i = 1;
    },
    //***************************************Tab Account Code Inquiry******************************/

    selectionGrid({ selectedRowsData }) {
      this.selectedAccCodeInqKeys = selectedRowsData.map(x => x.PK);
    },

    removeAccCodeInq(deletedItemPK, arrayName) {
      this.onSave();
    },

    onDelete() {
      this.$refs.gridData.deleteRows()
    },
  
    async onAdd() {
       if(this.txtIndependentCode.length === 0)
        {
          return this.showNotification('danger', this.$t('alert', 'common'), this.$t('please_choose_a_independent_code_first', 'common'))
        }
       switch (this.listFlexCode) {
        case "3":
            this.listData = await this._callProcedure("lg_sel_itemgroup_list", [ this.selectedCompany,]);
            this.dialogTitle = this.$t("st_code");
            this.listLabel = this.$t("item_group");
            this.codeLabel = this.$t("item_code");
            this.nameLabel = this.$t("item_name");
            this.dynamicHeader = this.BuildDynamicHeader("ST_CODE");
            this.procedure = "AC_SEL_6015018_V2";
            this.moreParas = null;
            this.autoSearch = true;
            this.multiSelectMode = true;
            this.$refs.refDynamicDialog.dialogIsShow = true;
        break
        
        case "2":
            this.listData = await this._callProcedure("lg_sel_itemgroup_list", [ this.selectedCompany,]);
            this.dialogTitle = this.$t("mcode");
            this.listLabel = this.$t("item_group");
            this.codeLabel = this.$t("parent_flex_value"); 
            this.nameLabel = this.$t("item_code");
            this.dynamicHeader = this.BuildDynamicHeader("MCODE");
            this.procedure = "AC_SEL_6015019_MCODE";
            this.moreParas = null;
            this.autoSearch = true;
            this.multiSelectMode = true;
            this.$refs.refDynamicDialog.dialogIsShow = true;
        break   
        case "1": 
            this.listData = await this._callProcedure("lg_sel_itemgroup_list", [ this.selectedCompany,]);
            this.dialogTitle = this.$t("subgroup");
            this.listLabel = this.$t("item_group");
            this.codeLabel = this.$t("parent_flex_value"); 
            this.nameLabel = this.$t("item_code");
            this.dynamicHeader = this.BuildDynamicHeader("SUBGROUP");
            this.procedure = "AC_SEL_6015015_SUBGROUP";
            this.moreParas = null;
            this.autoSearch = true;
            this.multiSelectMode = true;
            this.$refs.refDynamicDialog.dialogIsShow = true;
        break
       }    
    },

    onSave() {

      this.$refs.gridData.saveData()

       },

    onFillBackgroundAccCodeInq(e) {
      if (e.rowType == "data") {
        if (e.data.AC_LEVEL === "1") {
          e.rowElement.style.backgroundColor = "#E9967A";
        } else if (e.data.LEAF_YN === "N") {
          e.rowElement.style.backgroundColor = "#00FF87";
        }
      }
    },

    onSearch() {
      this.$refs.gridData.loadData();
    },

    async getListAccCodeInq(paramsData) {
      const dso = {
        type: "grid",
        selpro: "AC_SEL_6015017_ACC_INQUIRY",
        para: paramsData
      };
      this.listGrid = await this._dsoCall(dso, "select", false);

      this.$refs.gridData.instance.clearSelection();
    },
    getAccCodeItem(item) {
      this.txtIndependentCode   = item.AC_CD;
      this.txtIndependentLName  = item.AC_LNM;
      this.txtIndependentName   = item.AC_NM;
      this.txtIndependentFName  = item.AC_NM;
    },
    async openAccDialog() {
           this.storeProcedure="AC_SEL_ACCT_POPUP_6015018_1";
           this.$refs.accountDialog.dialogIsShow = true;
    },
    async openFlexGroupDialog() {
           this.storeProcedure="AC_SEL_ACCT_POPUP_6015018_1";
           this.$refs.accountDialog.dialogIsShow = true;
    },
    callBackDynamicDialog(item) {
      if(item.length > 0)
        {
           switch (this.listFlexCode) {
            case "3":
              for (let i = 0;i < item.length; i++)
              {
                this.$refs.gridData.addRowStruct({
                      PK                : "",
                      PARENT_FLEX_VALUE : this.txtIndependentCode,
                      STVAS_NM          : this.txtIndependentName,
                      STVAS_LNM         : this.txtIndependentLName,
                      STVAS_FNM         : this.txtIndependentFName,
                      FLEX_VALUE        : item[i].AC_CD,
                      FLEX_NM           : item[i].AC_NM,
                      FLEX_LNM          : item[i].AC_LNM,
                      FLEX_FNM          : item[i].AC_KNM,
                      REMARK            : "",
                      TABLE_NM          : "ST_CODE",
                      TCO_COMPANY_PK    : this.selectedCompany,
                      AUTO_YN           : "Y",
                      ACTIVE_YN         : "Y"
                    }); 
              }
            break;
            case "2":
               for (let i = 0;i < item.length; i++)
                {
                  this.$refs.gridData.addRowStruct({
                            PK                : "",
                            PARENT_FLEX_VALUE : this.txtIndependentCode,
                            STVAS_NM          : this.txtIndependentName,
                            STVAS_LNM         : this.txtIndependentLName,
                            STVAS_FNM         : this.txtIndependentFName,
                            FLEX_VALUE        : item[i].M_CODE,
                            FLEX_NM           : item[i].M_NM,
                            FLEX_LNM          : item[i].M_LNM,
                            FLEX_FNM          : item[i].M_KNM,
                            REMARK            : "",
                            TABLE_NM          : "TAC_MCODE",
                            TCO_COMPANY_PK    : this.selectedCompany,
                            AUTO_YN           : "Y",
                            ACTIVE_YN         : "Y"
                            });
                }
            break;
            case "1":
              for (let i = 0;i < item.length; i++)
              {
                this.$refs.gridData.addRowStruct({
                          PK                : "",
                          PARENT_FLEX_VALUE : this.txtIndependentCode,
                          STVAS_NM          : this.txtIndependentName,
                          STVAS_LNM         : this.txtIndependentLName,
                          STVAS_FNM         : this.txtIndependentFName,
                          FLEX_VALUE        : item[i].SUB_CD,
                          FLEX_NM           : item[i].SUB_NM,
                          FLEX_LNM          : item[i].SUB_LNM,
                          FLEX_FNM          : item[i].SUB_FNM,
                          REMARK            : "",
                          TABLE_NM          : "TAC_SUBCODE",
                          TCO_COMPANY_PK    : this.selectedCompany,
                          AUTO_YN           : "Y",
                          ACTIVE_YN         : "Y"
                          });
              }
            break;
           }
        }
    },
    BuildDynamicHeader(p_table_nm) {
      let header = [];
      if (p_table_nm == "ST_CODE") {
        header = [
          {
            dataField: "AC_GRP",
            caption: this.$t("ac_grp"),
          },
          {
            dataField: "AC_CD",
            caption: this.$t("ac_cd"),
          },
          {
            dataField: "AC_NM",
            caption: this.$t("ac_nm"),
          },
          {
            dataField: "AC_SNM",
            caption: this.$t("ac_snm"),
          },
          {
            dataField: "AC_LNM",
            caption: this.$t("ac_lnm"),
          },
           {
            dataField: "REMARK",
            caption: this.$t("remark"),
          },
           {
            dataField: "DRCR_TYPE",
            caption: this.$t("drcr_type"),
          },
           {
            dataField: "LEAF_YN",
            caption: this.$t("leaf_yn")
          }
         
        ];
        return header;
      }else if (p_table_nm == "MCODE")
      {
        header = [
          {
            dataField: "M_CODE",
            caption: this.$t("m_code"),
          },
          {
            dataField: "M_NM",
            caption: this.$t("m_nm"),
          },
          {
            dataField: "M_LNM",
            caption: this.$t("m_lnm"),
          },
          {
            dataField: "M_KNM",
            caption: this.$t("m_knm"),
          },
          {
            dataField: "PARENT_FLEX_VALUE",
            caption: this.$t("parent_flex_value"),
          },
           {
            dataField: "FLEX_VALUE",
            caption: this.$t("flex_value"),
          },
           {
            dataField: "USE_IF",
            caption: this.$t("use_if"),
          }
         
        ];
        return header;
      }else if (p_table_nm == "SUBGROUP")
      {
        header = [
          {
            dataField: "SUB_CD",
            caption: this.$t("sub_cd"),
          },
          {
            dataField: "SUB_NM",
            caption: this.$t("sub_nm"),
          },
          {
            dataField: "SUB_LNM",
            caption: this.$t("sub_lnm"),
          },
          {
            dataField: "SUB_FNM",
            caption: this.$t("sub_fnm"),
          },
          {
            dataField: "AUTO_YN",
            caption: this.$t("auto_yn"),
          }
         
        ];
        return header;
      }
    },
    //****************************************Tab Account Code Entry *****************************
    // select itemAccount va set tren grid Item Account
    valueChanged(e, colName, rowPK) {
      const newValue = e ? "Y" : "N";
      this.changeValue(newValue, colName, rowPK, true);
      if (colName === "REMAINED_YN") {
        if (e) {
          this.changeValue("Y", "MANDATORY_YN", rowPK, true);
        }
      }
    },

    changeValue(value, key, pk, isModified) {
      this.listItemAcc.map((item, index) => {
        if (item.PK === pk) {
          this.$set(item, key, value);
          if (isModified && item.PK) {
            if (item._rowstatus === "") {
              item._rowstatus = "u";
            }
          }
        }
      });
    },
    async getCompanyList() {
      const v_User = this.getUser;
      const dso = {
        type: "list",
        selpro: "sys_sel_list_company",
        para: [v_User.PK]
      };
      const result = await this._dsoCall(dso, "select", false);
      // console.log(result)
      if (result) {
        this.companyList = result;
        this.selectedCompany = this.companyList[0].PK;
      } else {
        this.companyList = [];
        this.selectedCompany = "";
      }
      
        /*{ CODE: "3",    NAME: "TAC_STCODE" },
          { CODE: "2",    NAME: "TAC_MCODE" },
          { CODE: "1",    NAME: "TAC_SUBCODE" }*/
      const parentCodes = ["ACBG2021"]
      const results = await this._getCommonCode2(parentCodes, this.getUser.TCO_COMPANY_PK)
      if(results.length) {
         //this.slipStatusList     = results[0]  //ACBG0010
         console.log(results[0]);
         this.flexCodeList   = results[0]
      }
    },
  }
};
</script>
