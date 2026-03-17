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
                v-model="selectedCompany2"
              ></v-select>
            </v-col>
            <v-col cols="4">
              <v-text-field clearable dense hide-details :label="$t('group_code')" v-model="txtGroup_Code"></v-text-field>
            </v-col>
            <v-col cols="2">
              <v-select
                dense
                hide-details
                item-value="CODE"
                item-text="NAME"
                :label="$t('useryn')"
                :items="userYNList"
                v-model="listUserYN"
              ></v-select>
            </v-col>
            <v-col cols="3">
              <v-btn
                icon
                tile
                :color="currentTheme"
                :disabled="isProcessing"
                @click="onTab2Search"
              >
                <v-icon>mdi-magnify</v-icon>
              </v-btn>
              <v-btn
                icon
                tile
                color="success"
                :disabled="isProcessing"
                @click="onAddTab2"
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
                @click="onDeleteTab2"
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
                @click="onSaveTab2"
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
              <DataGirdView ref="gridTab2"
              :header="[
                { dataField: 'PK', caption: this.$t('pk'),  visible:false , allowEditing: true },
                { dataField: 'GRP_CD', caption: this.$t('grp_cd'),  width: '100'  , allowEditing: true },
                { dataField: 'GRP_NM',  caption: this.$t('grp_nm') , allowEditing: true },
                { dataField: 'GRP_LNM',  caption: this.$t('grp_lnm') , allowEditing: true },
                { dataField: 'GRP_FNM',  caption: this.$t('grp_fnm') , allowEditing: true },
                { dataField: 'CRT_BY',  caption: this.$t('crt_by') , allowEditing: true},
                { dataField: 'CRT_DT',  caption: this.$t('crt_dt') , allowEditing: true},
                { dataField: 'MOD_BY',  caption: this.$t('mod_by') , allowEditing: true},
                { dataField: 'MOD_DT',  caption: this.$t('mod_dt') , allowEditing: true},
                { dataField: 'TCO_COMPANY_PK',  caption: this.$t('tco_company_pk') ,visible:false, allowEditing: true},
                { dataField: 'USE_YN', caption: this.$t('use_yn'),allowEditing: true, dataType:'checkbox'},
                ]"
              sel_procedure="AC_SEL_6015011_FLEXGROUP"
              upd_procedure ="AC_UPD_6015011_FLEXGROUP"
              :struct_obj ="['PK', 'GRP_CD','GRP_NM', 'GRP_LNM', 'GRP_FNM', 'TCO_COMPANY_PK', 'USE_YN']"
              select_mode ="MultipleHideBox"
              :update_paras ="['PK', 'GRP_CD','GRP_NM', 'GRP_LNM', 'GRP_FNM', 'TCO_COMPANY_PK', 'USE_YN']"
              :paste_cols   ="['PK', 'GRP_CD','GRP_NM', 'GRP_LNM', 'GRP_FNM', 'TCO_COMPANY_PK', 'USE_YN']"
              :auto_load="false"
              :default_value  ="{TCO_COMPANY_PK:this.selectedCompany2}"
              :filter_paras="[this.selectedCompany2, this.txtGroup_Code, this.listUserYN]"
              :max_height="limitHeight"
              @onSelectionChanged ="selectionGridTab2"  
              @onRowPrepared ="onFillBackgroundAccCodeInq"
              @callSaveResult="afterSave"
              :filterRow="true"
                /> 
            </v-col>
          </v-row>
      </v-col>
    </v-row>
    <delete-dialog
      ref="deleteAccCodeInq"
      :deleteProps="deletePropsTab2"
      @returnDeletedItem="removeAccCodeInq"
    ></delete-dialog>
    <delete-dialog
      ref="deleteDialog3"
      :deleteProps="deleteProps3"
      @returnDeletedItem="removeDeletedItem3"
    ></delete-dialog>
  </v-container>
</template>
<script>
import CellGridCheckbox from "@/components/table/CellGridCheckbox";
import DeleteDialog from "@/components/dialog/DeleteDialog.vue";
import AccountDialog from "@/components/dialog/AccountDialog.vue";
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
    DataGirdView
  },

  data: () => ({
    //account dialog
    accountDialog: false,
    itemAccountDialog: false,

    // Tab 1
    // searched fields
    date: "",
    menu: false,
    selectedCompany: "",
    accCode: "",
    selectedAccNode: [],
    active: [],
    txtGroup_Code:"",
    //data source
    companyList: [],
    
    //data source grids
    listItemAcc: [],
    listGridTab2: [],
    listGridTab3: [],
    //Process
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
    selectedCompany2: "",
    accCode2: "",
    accName2: "",
    selectedAccCodeInqKeys: [],
    cbo_ReportExcel: [],
    userYNList:[ 
          { CODE: "Y",    NAME: "Yes" },
          { CODE: "N",    NAME: "No" },
          { CODE: "ALL",  NAME: "Seleect All" }
    ],
    listUserYN:"Y",
    //Delete Dialog
    deletePropsTab2: [],
    deleteProps3: [],
    bookCcy: "VND"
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

    this.selectedCompany2 = user.TCO_COMPANY_PK;
  },

  methods: {

    selectionGridTab3() {
      //let i = 1;
    },
    afterSave(data){
       if(data)
       {
          this.showNotification('success', this.$t('alert'), 'UPDATE_SUSCESS');
          this.$refs.gridTab2.loadData();
       }   
     },
    addNewAccCdInq() {

    },
    async onExcel(){
      const cbo_ReportExcel =  await this._getCommonCode('ACRPT01', this.selectedCompany2);  
      var company_info = this.companyList.find(x => x.PK == this.selectedCompany2);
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
                  P_COMPANY: this.selectedCompany2, P_ACC_CODE: this.accCode2, P_ACC_NAME: this.accName2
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

    selectionGridTab2({ selectedRowsData }) {
      this.selectedAccCodeInqKeys = selectedRowsData.map(x => x.PK);
    },

    removeAccCodeInq(deletedItemPK, arrayName) {
      this.onSaveTab2();
    },

    onDeleteTab2() {
      this.$refs.gridTab2.deleteRows()
    },

    onAddTab2() {
      this.$refs.gridTab2.addRowStruct({
						    PK:"", 
                GRP_CD:"", 
                GRP_NM:"", 
                GRP_LNM:"", 
                GRP_FNM:"", 
                DEL_IF:"",
                TCO_COMPANY_PK: this.selectedCompany2, 
                USE_YN:"Y"
						  }, 1);      
      
    },

    onSaveTab2() {

      this.$refs.gridTab2.saveData()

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

    onTab2Search() {
      this.$refs.gridTab2.loadData();
    },

    async getListAccCodeInq(paramsData) {
      const dso = {
        type: "grid",
        selpro: "AC_SEL_6015017_ACC_INQUIRY",
        para: paramsData
      };
      this.listGridTab2 = await this._dsoCall(dso, "select", false);

      this.$refs.gridTab2.instance.clearSelection();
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
    },
  }
};
</script>
