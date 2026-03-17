<template>
  <v-container fluid class="pa-0" v-resize="onResize">
    <v-row no-gutters class="pa-2">
      <v-col cols="12">
          <v-row dense justify="start">
            <v-col cols="3">
            </v-col>
            <v-col cols="4">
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
            <v-col cols="3">
            </v-col>
            <v-col cols="2">
              <v-text-field clearable dense readonly hide-details :label="$t('account_pk')" v-model="txtAccountPK"   v-show="false"></v-text-field>
              <v-text-field clearable dense  hide-details :label="$t('account_code')" v-model="txtAccountCode"  @dblclick="openAccDialog('L')"></v-text-field>
            </v-col>
             <v-col cols="4">
              <v-text-field clearable dense  hide-details :label="$t('account_name')" v-model="txtAccountName"  @dblclick="openAccDialog('L')"></v-text-field>
             </v-col>
             <v-col cols="1">  
              <v-btn icon tile :color="currentTheme" :disabled="isProcessing"  @click="onResetCrtAcc('L')" ><v-icon>mdi-eraser</v-icon></v-btn>
             </v-col> 
          </v-row>
          <v-row dense justify="start">
            <v-col cols="3">
            </v-col>
            <v-col cols="2">
              <v-text-field clearable dense readonly hide-details :label="$t('sub_pk')" v-model="txtSubPK" v-show="false"></v-text-field>
              <v-text-field clearable dense  hide-details :label="$t('sub_code')" v-model="txtSubCode"  @dblclick="openAccDialog('S')"></v-text-field>
            </v-col>
             <v-col cols="4">
               <v-text-field clearable dense  hide-details :label="$t('sub_name')" v-model="txtSubName"  @dblclick="openAccDialog('S')"></v-text-field>
             </v-col>
             <v-col cols="1">
               <v-btn icon tile :color="currentTheme" :disabled="isProcessing"  @click="onResetCrtAcc('S')" ><v-icon>mdi-eraser</v-icon></v-btn>
             </v-col> 
          </v-row>
          <v-row dense justify="start">
            <v-col cols="3">
            </v-col>
            <v-col cols="2">
              <v-text-field clearable dense readonly hide-details v-model="txtMPK"  v-show="false"></v-text-field>
              <v-text-field clearable dense readonly hide-details v-model="txtDataFile"  v-show="false"></v-text-field>
              <v-text-field clearable dense readonly hide-details v-model="txtAccountCodeA"  v-show="false"></v-text-field>
              <v-text-field clearable dense  hide-details :label="$t('m_code')" v-model="txtMCode"  @dblclick="openAccDialog('M')"></v-text-field>
            </v-col>
             <v-col cols="4">
               <v-text-field clearable dense  hide-details :label="$t('m_name')" v-model="txtMName"  @dblclick="openAccDialog('M')"></v-text-field>
             </v-col>
             <v-col cols="1">
               <v-btn icon tile :color="currentTheme" :disabled="isProcessing"  @click="onResetCrtAcc('M')" ><v-icon>mdi-eraser</v-icon></v-btn>
             </v-col> 
          </v-row>
          <v-row dense justify="start">
            <v-col cols="12">
              <DataGirdView ref="gridData"
              :header="[
                  { dataField: 'PK',                caption: this.$t('pk'),                allowEditing: true, visible:false },
                  { dataField: 'TAC_LOCALCODE_PK',  caption: this.$t('tac_localcode_pk'),  allowEditing: true, visible:false },
                  { dataField: 'STVAS_CODE',        caption: this.$t('stvas_code') ,       allowEditing: true },
                  { dataField: 'AC_NM',             caption: this.$t('ac_nm') ,            allowEditing: true },
                  { dataField: 'TAC_SUBCODE_PK',    caption: this.$t('tac_subcode_pk') ,   allowEditing: true,visible:false },
                  { dataField: 'SUB_CD',            caption: this.$t('sub_cd') ,           allowEditing: true },
                  { dataField: 'SUB_NM',            caption: this.$t('sub_nm') ,           allowEditing: true },
                  { dataField: 'TAC_MCODE_PK',      caption: this.$t('tac_mcode_pk') ,     allowEditing: true,visible:false },
                  { dataField: 'M_CODE',            caption: this.$t('m_code') ,           allowEditing: true },
                  { dataField: 'M_NM',              caption: this.$t('m_nm') ,             allowEditing: true },
                  { dataField: 'TCO_COMPANY_PK',    caption: this.$t('tco_company_pk') ,   allowEditing: true,visible:false },
                  { dataField: 'USE_YN',            caption: this.$t('use_yn') ,           allowEditing: true, dataType:'checkbox'},
                  { dataField: 'STVAS_LNM',         caption: this.$t('stvas_lnm') ,        allowEditing: true }
                ]"
              sel_procedure ="AC_SEL_6015013_GLCODE"
              upd_procedure ="AC_UPD_6015013_GLCODE"
              :struct_obj ="['PK', 'TAC_LOCALCODE_PK','STVAS_CODE','TAC_SUBCODE_PK', 'SUB_CD','TAC_MCODE_PK','M_CODE', 'USE_YN','TCO_COMPANY_PK']"
              select_mode ="MultipleHideBox"
              :update_paras ="['PK', 'TAC_LOCALCODE_PK','STVAS_CODE', 'TAC_SUBCODE_PK', 'SUB_CD', 'TAC_MCODE_PK','M_CODE', 'USE_YN','TCO_COMPANY_PK']"
              :paste_cols   ="['PK', 'TAC_LOCALCODE_PK','STVAS_CODE', 'TAC_SUBCODE_PK', 'SUB_CD', 'TAC_MCODE_PK','M_CODE', 'USE_YN','TCO_COMPANY_PK']"
              :auto_load="false"
              :default_value  ="{ TCO_COMPANY_PK:this.selectedCompany }"
              :filter_paras="[this.selectedCompany, this.txtAccountPK, this.txtAccountCode, this.txtSubPK, this.txtSubCode, this.txtMPK, this.txtMCode]"
              :max_height="limitHeight"
              @onSelectionChanged ="selectionGrid"  
              @onRowPrepared ="onFillBackgroundAccCodeInq"
              @cellDblClick="onRowDblClick"
              @callSaveResult="afterSave"
              :filterRow="true"
                /> 
            </v-col>
          </v-row>
      </v-col>
    </v-row>
    <account-dialog
      ref="accountDialog3"
      @returnAccountInfo="getAccCodeItem3" :TCO_COMPANY_PK= this.selectedCompany :sel_pro="storeProcedure"
    ></account-dialog>
    <account-dialog
      ref="accountDialog"
      @returnAccountInfo="getAccCodeItem" :TCO_COMPANY_PK= this.selectedCompany :sel_pro="storeProcedure"
    ></account-dialog>
    <account-dialog
      ref="accountDialog1"
      @returnAccountInfo="getAccCodeItem1" :TCO_COMPANY_PK= this.selectedCompany :sel_pro="storeProcedure"
    ></account-dialog>
    <account-dialog
      ref="accountDialog2"
      @returnAccountInfo="getAccCodeItem2" :TCO_COMPANY_PK= this.selectedCompany :sel_pro="storeProcedure"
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
    txtAccountPK:"",
    txtAccountCode:"",
    txtAccountName:"",
    txtSubPK:"",
    txtSubCode:"",
    txtSubName:"",
    txtMPK:"",
    txtMCode:"",
    txtMName:"",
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
    txtDataFile:"",
    txtAccountCodeA:""
  }),

  created() {
    this.getCompanyList();
  },

  computed: {
    getUser: function() {
      return this.$store.getters["auth/user"];
    },
    limitHeight() {
      return this.windowHeight - 300;
    }
  },

  mounted() {
    const user = this.getUser;

    this.selectedCompany = user.TCO_COMPANY_PK;
  },

  methods: {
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
      if(selectedRowsData.length > 0)
      {
        this.selectedAccCodeInqKeys = selectedRowsData.map(x => x.PK);
        this.txtAccountCodeA = selectedRowsData[0].STVAS_CODE;
      }
    },

    removeAccCodeInq(deletedItemPK, arrayName) {
      this.onSave();
    },

    onDelete() {
      this.$refs.gridData.deleteRows()
    },

    async onAdd() {
       this.$refs.gridData.addRowStruct({
                      PK : "",                
                      TAC_LOCALCODE_PK :this.txtAccountPK,  
                      STVAS_CODE : this.txtAccountCode,        
                      AC_NM : this.txtAccountName,             
                      TAC_SUBCODE_PK : this.txtSubPK,    
                      SUB_CD : this.txtSubCode,            
                      SUB_NM : this.txtSubName,            
                      TAC_MCODE_PK : this.txtMPK,      
                      M_CODE : this.txtMCode,            
                      M_NM :this.txtMName,              
                      TCO_COMPANY_PK : this.selectedCompany,    
                      USE_YN : "Y", 
                      });  
    },
     
    onSave() {
        for(let i = 0; i < this.$refs.gridData.getDataSource().length; i++){        
          if(this.$refs.gridData.getDataSource()[i].TAC_LOCALCODE_PK.length === 0 )
          {
            return this.showNotification('danger', this.$t('alert', 'common'), this.$t('please_choose_a_code_tac_localcode_pk', 'common'))
          } 

          if(this.$refs.gridData.getDataSource()[i].TAC_SUBCODE_PK.length === 0 )
          {
            return this.showNotification('danger', this.$t('alert', 'common'), this.$t('please_choose_a_code_tac_subcode_pk', 'common'))
          } 

          if(this.$refs.gridData.getDataSource()[i].TAC_MCODE_PK.length === 0)
          {
            return this.showNotification('danger', this.$t('alert', 'common'), this.$t('please_choose_a_code_tac_mcode_pk', 'common'))
          }    
        }

        this.$refs.gridData.saveData();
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
      this.txtAccountPK     = item.PK;
      this.txtAccountCode   = item.AC_CD;
      this.txtAccountName   = item.AC_NM;
    },

    getAccCodeItem1(item) {
      this.txtSubPK     = item.PK;
      this.txtSubCode   = item.AC_CD;
      this.txtSubName   = item.AC_NM;
    },

    getAccCodeItem2(item) {
      this.txtMPK     = item.PK;
      this.txtMCode   = item.AC_CD;
      this.txtMName   = item.AC_NM;
    },
    getAccCodeItem3(item) {
      this.$refs.gridData.setCellSelected("TAC_LOCALCODE_PK",  item.PK);  	
      this.$refs.gridData.setCellSelected("STVAS_CODE",        item.AC_CD);          
      this.$refs.gridData.setCellSelected("AC_NM",             item.AC_NM);    
      this.txtAccountCodeA  = item.AC_CD;
    },
    onResetCrtAcc(name) {   
      switch (name) {
        case "L":
            this.txtAccountPK   = "";
            this.txtAccountCode = "";
            this.txtAccountName = ""; 
        break;
        case "S":
            this.txtSubPK   = "";
            this.txtSubCode = "";
            this.txtSubName = ""; 
        break;
        case "M":
            this.txtMPK   = "";
            this.txtMCode = "";
            this.txtMName = ""; 
        break;
      }   
    },
    async openAccDialog(code) {
           switch (code) {
              case "L":
                    this.storeProcedure="AC_SEL_ACCT_POPUP_6015018_1";
                    this.$refs.accountDialog.dialogIsShow = true;  
              break;

              case "S":
                    this.storeProcedure="AC_SEL_ACCT_POPUP_6015018_2";
                    this.$refs.accountDialog1.dialogIsShow = true;   
              break;

              case "M":
                    this.storeProcedure="AC_SEL_ACCT_POPUP_6015018_4";
                    this.$refs.accountDialog2.dialogIsShow = true;   
              break;
           }
    },
    async openFlexGroupDialog() {
           this.storeProcedure="AC_SEL_ACCT_POPUP_6015018_1";
           this.$refs.accountDialog.dialogIsShow = true;
    },
    callBackDynamicDialog(item) {
      if(item.length > 0)
        {
          switch (this.txtDataFile) {
            case "SUB_CD":
              for (let i = 0;i < item.length; i++)
              {
                this.$refs.gridData.setCellSelected("TAC_SUBCODE_PK", item[i].PK);  	
                this.$refs.gridData.setCellSelected("SUB_CD",         item[i].SUB_CD);          
                this.$refs.gridData.setCellSelected("SUB_NM",         item[i].SUB_NM);      

              }
              break;
            case "SUB_NM":
              for (let i = 0;i < item.length; i++)
              {
                this.$refs.gridData.setCellSelected("TAC_SUBCODE_PK", item[i].PK);  	
                this.$refs.gridData.setCellSelected("SUB_CD",         item[i].SUB_CD);          
                this.$refs.gridData.setCellSelected("SUB_NM",         item[i].SUB_NM);      

              }
            break;
            case "M_CODE":
              for (let i = 0;i < item.length; i++)
                {

                  this.$refs.gridData.setCellSelected("TAC_MCODE_PK",   item[i].PK);  	
                  this.$refs.gridData.setCellSelected("M_CODE",         item[i].M_CODE);          
                  this.$refs.gridData.setCellSelected("M_NM",           item[i].M_NM);    
                  
                }
              break;
            case "M_NM":
               for (let i = 0;i < item.length; i++)
                {

                  this.$refs.gridData.setCellSelected("TAC_MCODE_PK",   item[i].PK);  	
                  this.$refs.gridData.setCellSelected("M_CODE",         item[i].M_CODE);          
                  this.$refs.gridData.setCellSelected("M_NM",           item[i].M_NM);    
                  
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
            dataField: "M_KNN",
            caption: this.$t("m_knn"),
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
      
      const parentCodes = ["ACBG2021"]
      const results = await this._getCommonCode2(parentCodes, this.getUser.TCO_COMPANY_PK)
      if(results.length) {
         this.flexCodeList   = results[0]
      }
    },
    async onRowDblClick(_event) {
      this.txtDataFile = _event.column.dataField;
      if(_event.column.dataField === "STVAS_CODE" || _event.column.dataField === "AC_NM" ) {
          this.storeProcedure="AC_SEL_ACCT_POPUP_6015018_1";
          this.$refs.accountDialog3.dialogIsShow = true;  
      }
      if(_event.column.dataField === "SUB_CD" || _event.column.dataField === "SUB_NM" ) {
          this.listData = await this._callProcedure("lg_sel_itemgroup_list", [ this.selectedCompany,]);
          this.dialogTitle = this.$t("subgroup");
          this.listLabel = this.$t("item_group");
          this.codeLabel = this.$t("item_code");  
          this.nameLabel = this.$t("item_name");
          this.dynamicHeader = this.BuildDynamicHeader("SUBGROUP");
          this.procedure = "AC_SEL_6015015_SUBGROUP_V2";
          this.moreParas = [this.txtAccountCodeA];
          this.autoSearch = true;
          this.multiSelectMode = true;
          this.$refs.refDynamicDialog.dialogIsShow = true;
      }
      if(_event.column.dataField === "M_CODE" || _event.column.dataField === "M_NM" ) {
          this.listData = await this._callProcedure("lg_sel_itemgroup_list", [ this.selectedCompany,]);
          this.dialogTitle = this.$t("mcode");
          this.listLabel = this.$t("item_group");
          this.codeLabel = this.$t("item_code"); 
          this.nameLabel = this.$t("item_name");
          this.dynamicHeader = this.BuildDynamicHeader("MCODE");
          this.procedure = "AC_SEL_6015019_MCODE_V2";
          this.moreParas = [this.txtAccountCodeA];
          this.autoSearch = true;
          this.multiSelectMode = true;
          this.$refs.refDynamicDialog.dialogIsShow = true;
      }
    },
  }
};
</script>
