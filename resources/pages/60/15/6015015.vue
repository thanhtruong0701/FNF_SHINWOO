<template>
  <v-container fluid class="pa-0" v-resize="onResize">
    <v-row no-gutters>
      <v-col cols="12">
        <template>
          <v-container fluid class="pa-0">
            <v-row no-gutters>
              <v-col cols="7" class="pr-1 pt-2">
                <v-row dense justify="start">
                  <v-col cols="8">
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
                  <v-col cols="4">
                  </v-col>
                </v-row>
                <v-row dense justify="start" align="start">
                 <v-col cols="10">
                  <v-text-field
                    dense
                    v-model="txtIndependentCode"
                    :label="$t('independent_code')"
                    hide-details
                    @dblclick="openAccDialog('S')"
                  ></v-text-field>
                </v-col>
                <v-col cols="1">
                  <v-btn
                    icon
                    tile
                    :color="currentTheme"
                    :disabled="isProcessing"
                    @click="openAccDialog('S')"
                  >
                    <v-icon>mdi-image-filter-none</v-icon>
                  </v-btn>
                </v-col>
                <v-col cols="1">
                  <v-btn
                          icon
                          tile
                          :color="currentTheme"
                          :disabled="isProcessing"
                          @click="saveMaster_M"
                        >
                          <v-icon>mdi-content-save</v-icon>
                        </v-btn>
                </v-col>
                </v-row>
                <v-row dense>
                  <v-col cols="10">
                    <v-text-field
                      dense
                      v-model="accCode"
                      clearable
                      :label="$t('sub_code')"
                      hide-details
                      @keypress.enter="onSearch"
                    ></v-text-field>
                  </v-col>
                  <v-col cols="1">
                       
                  </v-col>
                  <v-col cols="1">
                        <v-btn
                          icon
                          tile
                          :color="currentTheme"
                          :disabled="isProcessing"
                          @click="onSearch"
                        >
                          <v-icon>mdi-magnify</v-icon>
                        </v-btn>
                      </v-col>
                </v-row>
                <v-row dense>
                  <v-col cols="12">
                    <DataGirdView ref="gridTab"
                    :header="[
                      { dataField: 'PK',                  caption: this.$t('pk'),              visible:false , allowEditing: true },
                      { dataField: 'SUB_CD',              caption: this.$t('sub_cd'),          width: '100'  , allowEditing: true },
                      { dataField: 'SUB_NM',              caption: this.$t('sub_nm') ,         allowEditing: true },
                      { dataField: 'SUB_LNM',             caption: this.$t('sub_lnm') ,        allowEditing: true },
                      { dataField: 'SUB_FNM',             caption: this.$t('sub_fnm') ,          allowEditing: true },
                      { dataField: 'PARENT_FLEX_VALUE',   caption: this.$t('parent_flex_value') , allowEditing: true},
                      { dataField: 'TCO_COMPANY_PK',      caption: this.$t('tco_company_pk') ,visible:false, allowEditing: true},
                      { dataField: 'ACTIVE_YN',             caption: this.$t('active_yn'),allowEditing: true, dataType:'checkbox'}
                      ]"
                    sel_procedure ="AC_SEL_6015015_SUBGROUP"
                    upd_procedure ="AC_UPD_6015015_SUBGROUP"
                    :struct_obj ="['PK', 'SUB_CD','SUB_NM', 'SUB_LNM', 'SUB_FNM', 'TCO_COMPANY_PK', 'ACTIVE_YN']"
                    select_mode ="MultipleHideBox"
                    :update_paras ="['PK', 'SUB_CD','SUB_NM', 'SUB_LNM', 'SUB_FNM', 'TCO_COMPANY_PK', 'ACTIVE_YN']"
                    :paste_cols   ="['PK', 'SUB_CD','SUB_NM', 'SUB_LNM', 'SUB_FNM', 'TCO_COMPANY_PK', 'ACTIVE_YN']"
                    :auto_load="false"
                    :default_value  ="{TCO_COMPANY_PK:this.selectedCompany}"
                    :filter_paras="[this.selectedCompany, this.txtIndependentCode, this.accCode]"
                    :max_height="limitHeight"
                    @onSelectionChanged ="selectiongridTab"  
                    @callSaveResult="afterSave"
                    :filterRow="true"
                      /> 
                  </v-col>
                </v-row>
              </v-col>
              <!--Free form Account Code Entry-->
              <v-col cols="5" class="pl-1 pt-2">
                <v-container fluid class="pa-0">
                  <v-row no-gutters>
                    <v-col cols="12">
                      <v-row dense align="center">
                        <v-col cols="7">
                        </v-col>
                        <v-col cols="5" align="right">
                          <v-tooltip bottom>
                            <template v-slot:activator="{ on }">
                              <v-btn icon tile v-on="on" :color="currentTheme" :disabled="isProcessing" @click="onExcel">
                                <v-icon>mdi-file-excel</v-icon>
                              </v-btn>
                            </template>
                            <span>{{ $t('excel') }}</span>                                                
                          </v-tooltip>  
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
                            @click="saveMaster_M"
                          >
                            <v-icon>mdi-content-save</v-icon>
                          </v-btn>
                        </v-col>
                      </v-row>
                      <v-row dense>
                        <v-col cols="6">
                          <v-text-field
                            dense
                            v-model="mstData.PARENT_FLEX_VALUE"
                            :label="$t('independent_code')"
                            @click="openAccDialog('A1')"
                            hide-details
                          ></v-text-field>
                        </v-col>
                        <v-col cols="6">
                        </v-col>
                      </v-row>

                      <v-row dense>
                        <v-col cols="4">
                          <v-text-field
                            v-show="false"
                            dense
                            v-model="mstData.TAC_FLEXGROUP_PK"
                          ></v-text-field>
                          <v-text-field
                            dense
                            v-model="mstData.GRP_CD"
                            :label="$t('flex_code_group')"
                            @change="onEditAccCD"
                            @dblclick="openAccDialog('A')"
                            hide-details
                          ></v-text-field>
                        </v-col>
                        <v-col cols="7">
                          <v-text-field
                            dense
                            v-model="mstData.GRP_NM"
                            :label="$t('flex_name_group')"
                            hide-details
                            class="pa-0"
                            @dblclick="openAccDialog('A')"
                            @change="onEditAccCD"
                          ></v-text-field>
                        </v-col>
                        <v-col cols="1">
                          <v-btn
                            icon
                            tile
                            :color="currentTheme"
                            :disabled="isProcessing"
                            @click="openAccDialog('A')"
                          >
                            <v-icon>mdi-image-filter-none</v-icon>
                          </v-btn>
                        </v-col>
                      </v-row>
                      <v-row>
                        <v-col cols="4">
                          <v-text-field
                            dense
                            v-model="mstData.SUB_CD"
                            hide-details
                            :label="$t('code')"
                            @change="onEditAccCD"
                          ></v-text-field>
                        </v-col>
                        <v-col cols="4">
                          <v-text-field
                            dense
                            v-model="mstData.LEN"
                            hide-details
                            :label="$t('len')"
                          ></v-text-field>
                        </v-col>
                        <v-col cols="4">
                          <v-checkbox
                            class="pt-0 mt-0"
                            v-model="mstData.AUTO_YN"
                            :label="$t('auto')"
                            dense
                            hide-details
                            true-value="Y" false-value="N" 
                          ></v-checkbox>
                        </v-col>
                      </v-row>

                      <v-row dense>
                        <v-col cols="8">
                          <v-text-field
                            dense
                            v-model="mstData.SUB_NM"
                            clearable
                            hide-details
                            :label="$t('name')"
                          ></v-text-field>
                        </v-col>
                        <v-col cols="4">
                          <v-checkbox
                            class="pt-0 mt-0"
                            v-model="mstData.ACTIVE_YN"
                            :label="$t('active_yn')"
                            dense
                            hide-details
                            true-value="Y" false-value="N" 
                          ></v-checkbox>
                        </v-col>
                      </v-row>
                      <v-row dense>
                        <v-col cols="12">
                          <v-text-field
                            dense
                            v-model="mstData.SUB_LNM"
                            clearable
                            hide-details
                            :label="$t('local_acnm')"
                          ></v-text-field>
                        </v-col>
                      </v-row>
                      <v-row dense>
                        <v-col cols="12">
                          <v-text-field
                            dense
                            v-model="mstData.SUB_FNM"
                            clearable
                            hide-details
                            :label="$t('foreign_acnm')"
                          ></v-text-field>
                        </v-col>
                      </v-row>
                    </v-col>
                  </v-row>
                </v-container>
              </v-col>
            </v-row>
          </v-container>
        </template>
      </v-col>
    </v-row>

    <account-dialog
      ref="accountDialog"
      @returnAccountInfo="getAccCodeItem" :sel_pro="storeProcedure"
    ></account-dialog>

    <account-dialog
      ref="accountDialog1"
      @returnAccountInfo="getAccCodeItem1" :sel_pro="storeProcedure"
    ></account-dialog>

    <delete-dialog
      ref="deleteDialog1"
      :deleteProps="deleteProps1"
      @returnDeletedItem="removeDeletedItem1"
    ></delete-dialog>

    <alert-dialog ref="alertDialog"></alert-dialog>
     <dynamic-dialog
      ref="refDynamicDialog"
      :companyPK="user.TCO_COMPANY_PK"
      :header="dynamicHeader"
      :listLabel="listLabel"
      :listData="listData"
      :codeLabel="codeLabel"
      :nameLabel="nameLabel"
      :dialogTitle="dialogTitle"
      :procedure="procedure"
      :moreParas="moreParas"
      :autoSearch="autoSearch"
      :multiSelectMode="multiSelectMode"
      @returnData="onSelectItemInfo"
    ></dynamic-dialog>
  </v-container>
</template>
<script>
import CellGridCheckbox from "@/components/table/CellGridCheckbox";
import DeleteDialog from "@/components/dialog/DeleteDialog.vue";
import AccountDialog from "@/components/dialog/AccountGetSPDialog.vue";
import DatePicker from "@/components/control/DatePicker.vue";
import AlertDialog from '@/components/dialog/AlertDialog';
import DataGirdView from '@/components/control/DataGridView.vue';
export default {
  layout: "default",
  middleware: "user",

  components: {
    CellGridCheckbox,
    "account-dialog": AccountDialog,
    "delete-dialog": DeleteDialog,
    "date-picker": DatePicker,
    DataGirdView,
    AlertDialog,
    DynamicDialog: () => import("@/components/dialog/DynamicDialog"),
  },

  data: () => ({
    //account dialog
    accountDialog: false,
    
    date: "",
    menu: false,
    selectedCompany: "",
    accCode: "",
    listTreeAcc: [],
    selectedAccNode: [],
    active: [],

    //data source
    companyList: [],
    //data source grids
    listItemAcc: [],
    listgridTab: [],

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

    //selected row tab Item Account
    selectedItemAcc: [],

    //selected account code entry tab 1
    selectedAccCodeEntry: [],

    // tab 2 Account Code Inquiry
    selectedAccCodeInqKeys: [],
    cbo_ReportExcel: [],

    //Delete Dialog
    deleteProps1: [],
    txtIndependentCode:"",
    selectedAcCDTab: [],
    bookCcy: "VND",
    mstData: null,
    mstPara: [],
    defaultParas: null,
    selectedTab: undefined,
    dynamicHeader: [],
    codeLabel: "",
    nameLabel: "",
    dialogTitle: "",
    procedure: "",
    moreParas: null,
    autoSearch: true,
    listLabel: "",
    listData: [],
    multiSelectMode: false,
    selectedAccount: "",
    storeProcedure:""
  }),

  created() {
    this.getCompanyList();
    this.initMasterData();
    this.initPara();
    this.selectedAccCodeEntry._rowstatus = 'i';
    
  },

  computed: {
    user() {
      return this.$store.getters["auth/user"];
    },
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
    async onExcel(){
      const cbo_ReportExcel =  await this._getCommonCode('ACRPT01', this.selectedCompany);  
      var company_info = this.companyList.find(x => x.PK == this.selectedCompany);
      var report_info = cbo_ReportExcel.find(x => x.CODE == "6015016");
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
                  P_COMPANY: this.selectedCompany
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

    afterSave(data){
       if(data)
       {
          this.showNotification('success', this.$t('alert'), 'UPDATE_SUSCESS');
       }   
     },

    //***************************************Tab Account Code Inquiry******************************/
  async openAccDialog(value) {
       switch (value) {
        case "S":
            this.storeProcedure="AC_SEL_ACCT_POPUP_6015018_1";
            this.$refs.accountDialog.dialogIsShow = true;
        break
        case "A":
              this.dialogTitle = this.$t("tac_flexgroup");
              this.codeLabel = this.$t("grp_cd");
              this.nameLabel = this.$t("grp_nm");
              this.dynamicHeader = this.BuildDynamicHeader("TAC_FLEXGROUP");
              this.procedure = "LG_SEL_FLEXGROUP_DLG";
              this.moreParas = null;
              this.autoSearch = true;
              this.multiSelectMode = true;
              this.$refs.refDynamicDialog.dialogIsShow = true;
              //this.selectedAccount = { ...row };
        break
        case "A1":
                this.storeProcedure="AC_SEL_ACCT_POPUP_6015018_1";
                this.$refs.accountDialog1.dialogIsShow = true;
          break
       }    
    },

    selectiongridTab({ selectedRowsData }) {
      if(selectedRowsData.length > 0)
      {
        this.searchMaster(selectedRowsData[0].PK);  
      }
    },

    checkUpdgridTab(data) {
      if (!data.cancel) {
        if (data.data._rowstatus !== "i") {
          data.data._rowstatus = "u";
        }
      }
    },

    removeAccCodeInq(deletedItemPK, arrayName) {
      this.onSaveTab();
    },

    onDelete() {
      if (!this.mstData.PK) {
            return this.showNotification('danger', this.$t('alert', 'common'), this.$t('please_choose_a_node_first', 'common'))
      }
      this.$refs.deleteDialog.dialogIsShow = true
      this.deleteProps = {
            proc: "AC_UPD_6015015_SUBGROUP_M",
            para: [
                  'd',
                   this.mstData.PK, 
                  '', 
                  '', 
                  '', 
                  '', 
                  '', 
                  '',
                  '',
                  '',
                  '',
                  '' ]  ,    
      }
      this.initMasterData();
    },
    onAdd() {
      this.mstData._rowstatus     = "i";
      this.mstData.PK             = ""; 
      this.mstData.SUB_CD         = ""; 
      this.mstData.SUB_NM         = ""; 
      this.mstData.SUB_LNM        = ""; 
      this.mstData.SUB_FNM        = "";
      this.mstData.TCO_COMPANY_PK = this.selectedCompany;
      this.mstData.AUTO_YN        = "Y";
      this.mstData.TABLE_PK       = "";
      this.mstData.TABLE_NM       = "";
      this.mstData.TAC_FLEXGROUP_PK   = "";
      this.mstData.GRP_CD         = "";
      this.mstData.GRP_NM         = "";
    },
    initPara() {
        this.mstPara = [
              "_rowstatus",
              "PK", 
              "SUB_CD", 
              "SUB_NM", 
              "SUB_LNM", 
              "SUB_FNM", 
              "TCO_COMPANY_PK", 
              "AUTO_YN",
              "TABLE_PK",
              "TABLE_NM",
              "TAC_FLEXGROUP_PK",
              "PARENT_FLEX_VALUE",
              "ACTIVE_YN"    
        ];
    },
    initMasterData() {
      this.mstData = {
            _rowstatus: "i",
              PK:"", 
              SUB_CD:"", 
              SUB_NM:"", 
              SUB_LNM:"", 
              SUB_FNM:"", 
              DEL_IF:"", 
              CRT_BY:"",
              CRT_DT:"", 
              MOD_BY:"", 
              MOD_DT:"", 
              TCO_COMPANY_PK: this.selectedCompany, 
              AUTO_YN:"Y",
              TABLE_PK:"",
              TABLE_NM:"",
              TAC_FLEXGROUP_PK:"",
              GRP_CD:"",
              GRP_NM:"",
              PARENT_FLEX_VALUE:"",
              LEN:"",
              ACTIVE_YN:'Y'
      };
    },
    onSaveTab() {
       /* if(this.mstData.PARENT_FLEX_VALUE.length === 0)
        {
          return this.showNotification('danger', this.$t('alert', 'common'), this.$t('please_choose_a_code_parent_flex_value', 'common'))
        }else
        {
          this.$refs.gridTab.saveData();
        } */
        this.$refs.gridTab.saveData();
    },

    async saveMaster_M() {
          if (this.mstData._rowstatus !== "i" && this.mstData._rowstatus !== "d") {
                this.mstData._rowstatus = "u";
          }
          const dso = {
                type: "control",
                selpro: "AC_SEL_6015015_SUBGROUP_M",
                updpro: "AC_UPD_6015015_SUBGROUP_M",
                para: [this.mstData.PK],
                elname: this.mstPara,
                data: this.mstData
          };
          let row = await this._dsoCall(dso, "update", true);
          if (row) {
                this.mstData = { ...row };
          }
    },
     async onSelectItemInfo(item)
      {
        if(item.length > 0)
        {
          this.mstData.TAC_FLEXGROUP_PK   = item[0].PK;
          this.mstData.GRP_CD             = item[0].GRP_CD;
          this.mstData.GRP_NM             = item[0].GRP_NM;
          this.mstData.TCO_COMPANY_PK     = item[0].TCO_COMPANY_PK;
          this.mstData.AUTO_YN            = item[0].USE_YN;

          if(this.mstData.AUTO_YN === 'Y' )
          {
           const dso = {
              type: "process",
              updpro: "AC_PRO_COUNT_FLEXGROUP",
              para: [this.mstData.TAC_FLEXGROUP_PK, this.mstData.LEN]
            };
            const result = await this._dsoCall(dso, "process", false);
            if (result.length > 0) {
                
                this.mstData.SUB_CD         = result[0].CODE;
                this.mstData.SUB_NM         = result[0].NAME;
              }  
          }
        }      
    },
    async onEditAccCD()
    {
        if(this.mstData.AUTO_YN === 'Y' )
        {
           const dso = {
              type: "process",
              updpro: "AC_PRO_COUNT_FLEXGROUP",
              para: [this.mstData.TAC_FLEXGROUP_PK, this.mstData.LEN]
            };
            const result = await this._dsoCall(dso, "process", false);
            console.log(result);
            if (result && result[0].PK > 0) {
                 this.mstData = {
                    SUB_CD:         result[0].CODE, 
                    SUB_NM:         result[0].NAME
              }
            }  
        }
    },
    //****************************************Tab Account Code Entry *****************************
    // select itemAccount va set tren grid Item Account
    onSelectItemAccount(item) {
      const selItem = this.selectedItemAcc;

      const itemAccIdx = this.listItemAcc.findIndex(x => x.PK === selItem.PK);
      if (itemAccIdx > -1) {
        if (!this.listItemAcc[itemAccIdx]._rowstatus) {
          this.listItemAcc[itemAccIdx]._rowstatus = "u";
        }
        this.listItemAcc[itemAccIdx].ITEM_NM = item.ITEM_NM;
        this.listItemAcc[itemAccIdx].ITEM_LNM = item.ITEM_LNM;
        this.listItemAcc[itemAccIdx].TAC_ABITEM_PK = item.PK;
        this.listItemAcc[itemAccIdx].TAC_ABITEM_ALIAS = item.ITEM_NM;
        this.listItemAcc[itemAccIdx].TAC_ABITEM_LALIAS = item.ITEM_LNM;
      }
    },

    // add item account tren grid
    onAddItemAccount() {
      this.listItemAcc.unshift({
        _rowstatus: "i",
        PK: Date.now(),
        TAC_ABACCTCODE_PK: this.accPK,
        TAC_ABITEM_PK: "",
        ITEM_NM: "",
        ITEM_LNM: "",
        TAC_ABITEM_ALIAS: "",
        TAC_ABITEM_LALIAS: "",
        DRCR_TYPE: "A",
        MANDATORY_YN: "N",
        REMAINED_YN: "N",
        PRINTABLE_YN: "Y"
      });

      //this.$refs.gridItemAcc.instance.addRow()
    },

    // Check tren grid va set row status la u
    checkUpdItemAcc(data) {
      if (!data.cancel) {
        if (data.data._rowstatus !== "i") {
          data.data._rowstatus = "u";
        }
      }
    },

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

    onSelectAccNode() {
      //this.listItemAcc = [];
      if (!this.active.length) {
        this.selectedAccNode = [];
        this.accPK = "";
      } else {
        this.selectedAccNode = { ...this.active[0] };
        this.accPK = this.selectedAccNode.PK;
        //alert(this.accPK)
      }
    },

    async searchMaster(p_tac_hgtrh_pk) {
      const dso = {
            type: "control",
            selpro: "AC_SEL_6015015_SUBGROUP_M",
            para: [p_tac_hgtrh_pk]
      };
      let row = await this._dsoCall(dso, "select", false);
      if (row) {
            this.mstData = {...row };
      }
    },

    removeDeletedItem1(deletedItemPK, arrayName) {
      if (deletedItemPK > 0) {
        return;
      }
    },

    // add new free from Account Code Entry
    onSearch() {
       /*if(this.txtIndependentCode.length === 0)
        {
          return this.showNotification('danger', this.$t('alert', 'common'), this.$t('please_choose_a_code_first', 'common'))
        }else
        {
          this.$refs.gridTab.loadData();
        } */
        this.$refs.gridTab.loadData();
      
    },
  BuildDynamicHeader(p_table_nm) {
      let header = [];
      if (p_table_nm == "TAC_FLEXGROUP") {
        header = [
          {
            dataField: "GRP_CD",
            caption: this.codeLabel,
          },
          {
            dataField: "GRP_NM",
            caption: this.nameLabel,
          },
          {
            dataField: "GRP_LNM",
            caption: this.$t("grp_fnm"),
          },
          {
            dataField: "USE_YN",
            caption: this.$t("use_yn"),
          }
         
        ];
        return header;
      }
    },
    
    getAccCodeItem(item) {
        this.txtIndependentCode         = item.AC_CD;
        this.mstData.PARENT_FLEX_VALUE  = item.AC_CD;
    },
   
    getAccCodeItem1(item) {
        this.mstData.PARENT_FLEX_VALUE  = item.AC_CD;
    },
    //**************************************************/

    async getCompanyList() {
      const v_User = this.getUser;
      const dso = {
        type: "list",
        selpro: "sys_sel_list_company",
        para: [v_User.PK]
      };
      const result = await this._dsoCall(dso, "select", false);
      if (result) {
        this.companyList = result;
        this.selectedCompany = this.companyList[0].PK;
      } else {
        this.companyList = [];
        this.selectedCompany = "";
      }

      const parentCodes = ["ACBG2020"]
      const results = await this._getCommonCode2(parentCodes, this.user.TCO_COMPANY_PK)
      if(results.length) {
         //this.slipStatusList     = results[0]  //ACBG0010
         this.mstData.LEN   = results[0][0].CODE
      }
    }, 
  }
};
</script>
