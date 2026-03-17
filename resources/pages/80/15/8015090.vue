<template>
  <v-container fluid class="pa-0" v-resize="onResize">
    <v-row no-gutters>
      <v-col cols="5">
        <!-- Search Panel -->
        <v-row justify="center">
          <v-col cols="12">
            <v-card outlined tile>
              <v-container fluid class="pb-0">
                <v-row dense align="center" justify="space-between">
                  <v-col md="6" sm="6" cols="12">
                    <v-select
                      cache-items
                      clearable
                      dense
                      hide-details
                      item-value="PK"
                      item-text="TEXT"
                      :label="$t('company')"
                      :items="companyList"
                      v-model="lstCompany"
                      @change="onChangeCompany"
                    ></v-select>
                  </v-col>
                  <v-col md="6" sm="6" cols="12">
                    <div class="d-flex justify-end">
                      <!-- Copy -->
                      <BaseButton
                        icon_type="search"
                        :btn_text="$t('search')"
                        @onclick="onSearch"
                      />

                      <!-- Report -->
                      <BaseButton
                        icon_type="print"
                        :btn_text="$t('report_excel')"
                        @onclick="exportReport('EXCEL')"
                      />
                    </div>
                  </v-col>
                </v-row>
                <v-row dense align="center" justify="space-between">
                  <v-col md="6" sm="6" cols="12">
                    <v-text-field
                      dense
                      cache-items
                      hide-details
                      item-value="PK"
                      item-text="TEXT"
                      :label="$t('biz_code')"
                      v-model="txtBiz_Code"
                    ></v-text-field>
                  </v-col>
                  <v-col md="6" sm="6" cols="12">
                    <v-text-field
                      dense
                      cache-items
                      hide-details
                      item-value="PK"
                      item-text="TEXT"
                      :label="$t('tax_code')"
                      v-model="txtTax_Code"
                    ></v-text-field>
                  </v-col>
                </v-row>
                <v-row dense align="center" justify="space-between">
                  <v-col md="12" sm="6" cols="12">
                    <v-text-field
                      dense
                      cache-items
                      hide-details
                      item-value="PK"
                      item-text="TEXT"
                      :label="$t('biz_name')"
                      v-model="txtBiz_Name"
                    ></v-text-field>
                  </v-col>
                </v-row>
              </v-container>
            </v-card>
          </v-col>
        </v-row>
        <!-- Data Table -->
        <v-row justify="center">
          <v-col cols="12" class="py-0">
            <v-card outlined tile v-resize="onResize">
              <DataGridView
                column-resizing-mode="widget"
                ref="gridMaster"
                :auto_load="false"
                select_mode="Multiple"
                :max_height="limitHeight"
                @cellClick="onCellClickMaster"
                :header="[
                  {
                    dataField: 'NO',
                    caption: $t('stt'),
                    allowEditing: false,
                  },
                  {
                    dataField: 'PARTNER_ID',
                    caption: this.$t('partner_id'),
                    allowEditing: false,
                  },
                  {
                    dataField: 'PARTNER_NAME',
                    caption: this.$t('partner_name'),
                    allowEditing: false,
                  },
                  {
                    dataField: 'PARTNER_LNAME',
                    caption: this.$t('partner_lname'),
                    allowEditing: false,
                  },
                  {
                    dataField: 'TAX_CODE',
                    caption: this.$t('tax_code'),
                    allowEditing: false,
                  },
                ]"
                @setDataSource="onAfterLoad"
                sel_procedure="AC_SEL_8015090_1_NOCACHE"
                :filter_paras="[
                  this.lstCompany,
                  this.txtBiz_Code,
                  this.txtBiz_Name,
                  this.txtTax_Code,
                ]"
                :update_paras="[]"
                :filterRow="true"
              />
            </v-card>
          </v-col>
        </v-row>
      </v-col>
      <v-col cols="7">
        <v-row justify="center">
          <v-col cols="12">
            <v-card outlined tile>
              <v-container fluid class="pb-0">
                <v-row dense align="center" justify="space-between">
                  <v-col sm="3" cols="12">
                    <BaseSelect :label="$t('trans_type_ap')" v-model="lstTransTypeAP" :lstData="transTypeListAP" item-value="PK" item-text="NAME" >
                      <template v-slot:append>
                          <v-tooltip bottom>
                              <template v-slot:activator="{ on }">
                                  <v-icon v-on="on" :color="currentTheme" @click="onFillAP">mdi-content-duplicate</v-icon>
                              </template>
                          </v-tooltip>
                      </template>
                    </BaseSelect>
                  </v-col>
                  <v-col sm="3" cols="12">
                    <BaseSelect :label="$t('trans_type_ar')" v-model="lstTransTypeAR" :lstData="transTypeListAR" item-value="PK" item-text="NAME" >
                      <template v-slot:append>
                          <v-tooltip bottom>
                              <template v-slot:activator="{ on }">
                                  <v-icon v-on="on" :color="currentTheme" @click="onFillAR">mdi-content-duplicate</v-icon>
                              </template>
                          </v-tooltip>
                      </template>
                    </BaseSelect>
                  </v-col>
                  <v-col sm="6" cols="12">
                    <div class="d-flex justify-end">
                      <!-- Add -->
                      <BaseButton
                        icon_type="add_new"
                        :btn_text="$t('btn_add')"
                        @onclick="addNewDetails()"
                      />

                      <!-- Save -->
                      <BaseButton
                        icon_type="save"
                        :btn_text="$t('save')"
                        @onclick="saveMaster()"
                      />

                      <!-- Delete -->
                      <BaseButton
                        icon_type="delete"
                        :btn_text="$t('delete')"
                        @onclick="openDeleteDialog()"
                      />
                    </div>
                  </v-col>
                </v-row>
              </v-container>
            </v-card>
          </v-col>
        </v-row>
        <v-row justify="center">
          <v-col cols="12" class="py-0">
            <v-card outlined tile v-resize="onResize">
              <DataGridView
                column-resizing-mode="widget"
                ref="gridDetails"
                :auto_load="false"
                select_mode="Single"
                :max_height="limitHeight1"
                @cellDblClick="onCellDblClickDetails"
                @cellClick="onCellClickDetails"
                @selection-changed="selectionChanged"
                :filterRow="true"
                :header="[
                  {
                    dataField: 'NO',
                    caption: $t('stt'),
                    allowEditing: false,
                  },
                  {
                    dataField: 'KIND_CD',
                    caption: this.$t('kind_cd'),
                    allowEditing: false,
                  },
                  {
                    dataField: 'KIND_NM',
                    caption: this.$t('kind_nm'),
                    allowEditing: false,
                  },
                  {
                    dataField: 'KIND_LNM',
                    caption: this.$t('kind_lnm'),
                    allowEditing: false,
                    with: 100
                  },
                  {
                    dataField: 'KIND_KNM',
                    caption: this.$t('kind_knm'),
                    allowEditing: false,
                    with: 100
                  },
                  {
                    dataField: 'DEFUALT_YN',
                    caption: this.$t('defualt_yn'),
                    allowEditing: false,
                    dataType:'checkbox',
                    cssClass: 'cell-align-center'
                  },
                  {
                    dataField: 'TAC_ABTRTYPE_PK_AP',
                    caption: this.$t('tac_abtrtype_pk_ap'),
                    allowEditing: false,
                    visible: false
                  },

                  {
                    dataField: 'TRANS_TYPE_AP_CODE',
                    caption: this.$t('trans_type_ap_code'),
                    allowEditing: false,
                  },
                  {
                    dataField: 'TAC_ABTRTYPE_PK_AR',
                    caption: this.$t('tac_abtrtype_pk_ar'),
                    allowEditing: false,
                    visible: false
                  },

                  {
                    dataField: 'TRANS_TYPE_AR_CODE',
                    caption: this.$t('trans_type_ar_code'),
                    allowEditing: false,
                  },
                  {
                    dataField: 'M_CODE',
                    caption: this.$t('m_code'),
                    allowEditing: false,
                  },
                  {
                    dataField: 'M_NAME',
                    caption: this.$t('m_name'), 
                    allowEditing: false,
                  },
                  {
                    dataField: 'USE_YN',
                    caption: this.$t('USE_YN'),
                    dataType:'checkbox',
                    allowEditing: false,
                  },
                  {
                    dataField: 'TAX_CODE',
                    caption: this.$t('tax_code'),
                    allowEditing: false,
                  },
                  {
                    dataField: 'PARTNER_NAME',
                    caption: this.$t('partner_name'),
                    allowEditing: false,
                    
                  },
                ]"
                @setDataSource="onAfterLoad"
                sel_procedure="AC_SEL_8015090_2_NOCACHE"
                :filter_paras="[
                  this.lstCompany,
                  this.txttco_buspartner_pk
                ]"
                upd_procedure="AC_UPD_8015090_3" 
                :update_paras="[
                  'TAC_BP_BIZ_KIND_PK',
                  'TCO_BUSPARTNER_PK',
                  'TAC_BIZ_KIND_PK',
                  'TAC_STCODE_PK',
                  'KIND_CD',
                  'KIND_NM',
                  'KIND_LNM',
                  'KIND_KNM',
                  'DEFUALT_YN',
                  'M_CODE',
                  'M_NAME',
                  'USE_YN',
                  'TAX_CODE',
                  'PARTNER_NAME',
                  'TAC_ABTRTYPE_PK_AP',
                  'TAC_ABTRTYPE_PK_AR'
                ]"
              />
            </v-card>
          </v-col>
        </v-row>
      </v-col>
    </v-row>

    <!-- Company Dialog -->
    <company-dialog
      v-if="companyDialog"
      @closeCompanyDialog="companyDialog = false"
      @returnCompanyInfo="mappingCompany"
    ></company-dialog>

    <delete-dialog
      ref="deleteDialog"
      :deleteProps="deleteProps"
      @returnDeletedItem="removeDeletedItem"
    ></delete-dialog>

    <partners-list-dialog
      ref="partnersDialog"
      @callBackData="mappingPartners"
      :tac_biz_kind_pk="txttco_buspartner_pk"
      :multiple_yn="multiple_yn"
    ></partners-list-dialog>

    <account-dialog ref="accountDialog" @returnAccountInfo="getUppAccDialog"></account-dialog>
    <account-st-dialog ref="accountDialog6" @returnAccountInfo="getSTAccountCode" :sel_pro="storeProcedure"></account-st-dialog>
  </v-container>
  
</template>

<script>
import CellGridCheckbox from "@/components/table/CellGridCheckbox";
import DeleteDialog from "@/components/dialog/DeleteDialog";
import CompanyDialog from "@/components/dialog/CompanyBizplaceDialog";
import AccountDialog from "@/components/dialog/AccountKindDialog.vue";
import AccountStDialog from "@/components/dialog/SubAccountDialog.vue";
import moment from "moment";

export default {
  layout: "default",
  middleware: "user",

  components: {
    CellGridCheckbox,
    DeleteDialog,
    CompanyDialog,
    "account-st-dialog":AccountStDialog,
    "account-dialog": AccountDialog,
    partnersListDialog: () => import("@/components/dialog/KindCodeListDialog"),
  },

  data: () => ({
    // Search Options
    txtBiz_Code: "",
    txtBiz_Name: "",
    txtTax_Code: "",
    companyList: [],
    lstCompany: "",

    // Table Data
    userList: [],
    focusedRowKey: 0,
    selectedUserKeys: [],
    selectedUserCompanyKeys: [],
    chkBoxModeGridDetail: "none",
    selectionMode: "none",
    // Company Dialog
    companyDialog: false,
    selectedCompany: "",

    //Delete dialog confirm
    deleteDialog: false,
    deleteConfirm: false,
    deleteProps: [],
    tco_comp_pk: "",
    txttco_buspartner_pk: 0,
    itemInfoList:[],
    multiple_yn:"Single",
    storeProcedure:"",
    transTypeListAP:[],
    lstTransTypeAP:"",
    transTypeListAR:[],
    lstTransTypeAR:""
  }),

  computed: {
    user() {
      return this.$store.getters["auth/user"];
    },
    limitHeight() {
      return this.windowHeight - 250;
    },
    limitHeight1() {
      return this.windowHeight - 170;
    },
  },
  created() {
    this.getListCodes();
  },

  methods: {
    async getListCodes() {
      const dso_company_list = {
        type: "list",
        selpro: "SYS_SEL_LIST_COMPANY",
        para: [this.user.PK],
      };
      this.companyList = await this._dsoCall(dso_company_list, "select", false);
      this.lstCompany = this.companyList[0].PK;

      const dso_trans_type_ap = {
          type: "list",
          selpro: "AC_SEL_TRANS_TYPE_LIST",
          para: [this.lstCompany, "I"],
      };
      this.transTypeListAP = await this._dsoCall(dso_trans_type_ap, "select", false);


      const dso_trans_type_ar = {
          type: "list",
          selpro: "AC_SEL_TRANS_TYPE_LIST",
          para: [this.lstCompany, "O"],
      };
      this.transTypeListAR = await this._dsoCall(dso_trans_type_ar, "select", false);

    },
    onAfterLoad() {},
    onSearch() {
      this.$refs.gridMaster.loadData();
    },
    onCellClickMaster(data) {
      this.txttco_buspartner_pk = this.$refs.gridMaster.selectedDatas[0]["PK"];
      this.$refs.gridDetails.loadData();
    },
    
    mappingPartners(item) {
      if (this.selectedItemAcc === undefined || this.selectedItemAcc === null) {
        for ( let i = 0; i < item.length; i++ )
          {
            this.$refs.gridDetails.addRowStruct({
              TAC_BP_BIZ_KIND_PK  : "",
              TCO_BUSPARTNER_PK   : this.txttco_buspartner_pk,
              TAC_BIZ_KIND_PK     : item[i].PK,
              TAC_STCODE_PK       : item[i].TAC_STCODE_PK,
              KIND_CD             : item[i].KIND_CD,
              KIND_NM             : item[i].KIND_NM,
              KIND_LNM             : item[i].KIND_LNM,
              KIND_KNM             : item[i].KIND_KNM,
              DEFUALT_YN          : "Y",
              M_CODE              : item[i].M_CODE,
              M_NAME              : item[i].M_NAME,
              USE_YN              : "Y"  ,
              TAX_CODE            : this.$refs.gridMaster.selectedDatas[0]["TAX_CODE"],
              PARTNER_NAME        : this.$refs.gridMaster.selectedDatas[0]["PARTNER_NAME"],
              TAC_ABTRTYPE_PK_AP              : item[i].TAC_ABTRTYPE_PK_AP,
              TRANS_TYPE_AP_CODE              : item[i].TRANS_TYPE_AP_CODE,
              TAC_ABTRTYPE_PK_AR              : item[i].TAC_ABTRTYPE_PK_AR,
              TRANS_TYPE_AR_CODE              : item[i].TRANS_TYPE_AR_CODE,

            });
          }
      } else {
        const selItem = this.selectedItemAcc;
        const itemAccIdx = this.itemInfoList.findIndex((x) => x.PK === selItem.PK);

        if (itemAccIdx > -1) {
          if (!this.itemInfoList[itemAccIdx]._rowstatus) {
            if (this.itemInfoList[itemAccIdx].PK == "") {
              this.itemInfoList[itemAccIdx]._rowstatus = "i";
              for (let i = 0; i < item.length; i++) {
                this.$refs.gridDetails.addRowStruct({
                  TAC_BP_BIZ_KIND_PK  : "",
                  TCO_BUSPARTNER_PK   : this.txttco_buspartner_pk,
                  TAC_BIZ_KIND_PK     : item[i].PK,
                  TAC_STCODE_PK       : item[i].TAC_STCODE_PK,
                  KIND_CD             : item[i].KIND_CD,
                  KIND_NM             : item[i].KIND_NM,
                  KIND_LNM             : item[i].KIND_LNM,
                  KIND_KNM             : item[i].KIND_KNM,
                  DEFUALT_YN          : "Y",
                  M_CODE              : item[i].M_CODE,
                  M_NAME              : item[i].M_NAME,
                  USE_YN              : "Y",
                  TAX_CODE            : this.$refs.gridMaster.selectedDatas[0]["TAX_CODE"],
                  PARTNER_NAME        : this.$refs.gridMaster.selectedDatas[0]["PARTNER_NAME"]
                });
              }
            } else {
              this.$refs.gridDetails.setCellSelected("TAC_BIZ_KIND_PK", item.PK );
              this.$refs.gridDetails.setCellSelected("TAC_STCODE_PK", item.TAC_STCODE_PK );
              this.$refs.gridDetails.setCellSelected("KIND_CD", item.KIND_CD );
              this.$refs.gridDetails.setCellSelected("KIND_NM", item.KIND_NM );
              this.$refs.gridDetails.setCellSelected("KIND_LNM", item.KIND_LNM );
              this.$refs.gridDetails.setCellSelected("KIND_KNM", item.KIND_KNM );
              this.$refs.gridDetails.setCellSelected("M_CODE", item.M_CODE );
              this.$refs.gridDetails.setCellSelected("M_NAME", item.M_NAME );
            }
          }
        } else {
              this.$refs.gridDetails.setCellSelected("TAC_BIZ_KIND_PK", item[0].PK );
              this.$refs.gridDetails.setCellSelected("TAC_STCODE_PK", item[0].TAC_STCODE_PK );
              this.$refs.gridDetails.setCellSelected("KIND_CD", item[0].KIND_CD );
              this.$refs.gridDetails.setCellSelected("KIND_NM", item[0].KIND_NM );
              this.$refs.gridDetails.setCellSelected("KIND_LNM", item[0].KIND_LNM );
              this.$refs.gridDetails.setCellSelected("KIND_KNM", item[0].KIND_KNM );
              this.$refs.gridDetails.setCellSelected("M_CODE", item[0].M_CODE );
              this.$refs.gridDetails.setCellSelected("M_NAME", item[0].M_NAME );
            }
      }
    },
    getSTAccountCode(item) {
            this.$refs.gridDetails.setCellSelected("TAC_STCODE_PK", item.PK);
            this.$refs.gridDetails.setCellSelected("M_CODE", item.AC_CD );
            this.$refs.gridDetails.setCellSelected("M_NAME", item.AC_NM );
    },
    getUppAccDialog(item) {
      console.log(item)
         /*   if (item) {
                //console.log(item)
                this.upperAccCode = item.AC_CD;
                this.upperAccName = item.AC_NM;
                this.upperAccPK = item.PK;
                //this.selectedLevel = item.AC_LEVEL
                this.selBalType = item.DRCR_TYPE ? item.DRCR_TYPE : "";
                this.chkCustomer = item.CUST_YN === "Y" ? true : false;
                this.chkCustBal = item.CUST_REMYN === "Y" ? true : false;
                this.chkProfCost = item.PL_YN === "Y" ? true : false;

                this.selPLType = item.PL_TYPE ? item.PL_TYPE : "";
                this.selBudgetType = item.BUDGET_TYPE ? item.BUDGET_TYPE : "";
                this.selAcType = item.AC_TYPE ? item.AC_TYPE : "";
                this.selAcGrp = item.AC_GRP ? item.AC_GRP : "";
            } else {
                this.upperAccCode = "";
                this.upperAccName = "";
                this.upperAccPK = "";
                //this.selectedLevel = item.AC_LEVEL
                this.selBalType = "";
                this.chkCustomer = false;
                this.chkCustBal = false;
                this.chkProfCost = false;

                this.selPLType = "";
                this.selBudgetType = "";
                this.selAcType = "";
                this.selAcGrp = "";
            }*/
        },
    onChangeCompany() {
      this.onSearch();
    },
    addNewDetails() {
      this.selectedItemAcc = null;
      this.multiple_yn = "Multiple";
      this.txttco_buspartner_pk = this.$refs.gridMaster.selectedDatas[0]["PK"];
      this.$refs.partnersDialog.dialogIsShow = true;
    },

    onCellDblClickDetails(data) {
        console.log(data);
        if(data.column.dataField == "KIND_LNM" || data.column.dataField == "KIND_NM" || data.column.dataField == "KIND_KNM" )
        {

          this.selectedItemAcc = {...data.data};  
          this.$refs.partnersDialog.dialogIsShow = true;  

        }else if( data.column.dataField == "M_CODE" || data.column.dataField == "M_NAME" )
        {
          this.storeProcedure="AC_SEL_ACCT_POPUP_6015018";
          this.$refs.accountDialog6.dialogIsShow = true;
        }
      
    },
    onCellClickDetails(data) {
        this.selectedItemAcc = {...data.data};  
    },
    selectionChanged(data) {
        this.selectedItemAcc = {...data};  
    },
    saveMaster(){
         this.$refs.gridDetails.saveData();
    },
    openDeleteDialog() {
        this.$refs.gridDetails.deleteRows();
    },
    removeDeletedItem(){

    },
    onFillAP(){

      let trans_type_code = "";
      this.transTypeListAP.forEach((item) => {

          if (item.PK === this.lstTransTypeAP) {
            trans_type_code =  item.NAME;
          }

        });

      for (let i = 0; i < this.$refs.gridDetails.getSelectRowsData().length; i++) {
          this.$refs.gridDetails.setCellValue("TAC_ABTRTYPE_PK_AP", this.lstTransTypeAP, this.$refs.gridDetails.getSelectRowsData()[i].PK);
          this.$refs.gridDetails.setCellValue("TRANS_TYPE_AP_CODE", trans_type_code, this.$refs.gridDetails.getSelectRowsData()[i].PK);
      }
    },
    onFillAR(){

      let trans_type_code = "";
      this.transTypeListAP.forEach((item) => {

          if (item.PK === this.lstTransTypeAP) {
            trans_type_code =  item.NAME;
          }

        });
      for (let i = 0; i < this.$refs.gridDetails.getSelectRowsData().length; i++) {
          this.$refs.gridDetails.setCellValue("TAC_ABTRTYPE_PK_AR", this.lstTransTypeAR, this.$refs.gridDetails.getSelectRowsData()[i].PK);
          this.$refs.gridDetails.setCellValue("TRANS_TYPE_AR_CODE", trans_type_code, this.$refs.gridDetails.getSelectRowsData()[i].PK);
      }
    }
  },

  mounted() {},
};
</script>
