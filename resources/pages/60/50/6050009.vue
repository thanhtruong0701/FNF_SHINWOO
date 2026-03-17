<template>
  <v-container fluid class="px-0 pt-0" v-resize="onResize">
    <v-row no-gutters class="my-1">
      <v-col cols="12">
        <v-row no-gutters class="px-1 py-1">
          <v-col cols="3" class="px-1 py-1">
            <v-select
              dense
              cache-items
              hide-details
              outlined
              item-value="PK"
              item-text="TEXT"
              :label="$t('company', 'common')"
              :items="companyList"
              v-model="selectedCompany"
              class="white"
              @change="onChangeCompany"
            >
            </v-select>
          </v-col>
          <v-col cols="3" class="px-1 py-1">
            <v-select
              dense
              outlined
              hide-details
              :rules="validationRule.require"
              item-value="PK"
              item-text="TEXT"
              :label="$t('biz_place')"
              :items="bizPlaceList"
              v-model="lstBizPlace"
              @change="onChangeBizPlace"
            ></v-select>
          </v-col>

          <v-col cols="1" class="px-1 py-1">
                  <v-select
                    dense
                    outlined
                    cache-items
                    hide-details
                    item-value="CODE"
                    item-text="NAME"
                    :label="$t('vat_tax')"
                    :items="vatTaxList"
                    v-model="lstVatTax"
                  ></v-select>
                </v-col>
          <v-col cols="1" class="px-1 py-1">
             <i style="color:red; ">{{$t('rows')}} : {{this.returnRows}}  </i>   
          </v-col>
          <v-col cols="12" lg="4" class="pl-1">
             
            <div class="d-flex justify-end">
              <BaseButton
                icon_type="search"
                :btn_text="$t('search')"
                @onclick="onSearchMaster"
              />
              <BaseButton
                icon_type="confirm"
                :btn_text="$t('confirm')"
                @onclick="onConfirm"
              />
              <BaseButton
                icon_type="cancel"
                :btn_text="$t('cancel')"
                @onclick="onCancel"
              /> 
            
            </div>
          </v-col>
        </v-row>
        <v-row no-gutters class="px-1 py-1">
          <v-col cols="12" lg="3" class="px-1 py-1">
            <v-row justify="space-between" no-gutters>
              <v-col cols="4" class="px-1 py-1">
                <datePicker
                  outlined
                  :label="$t('month')"
                  :type="'month'"
                  @returnValue="month = $event"
                ></datePicker>
              </v-col>
              <v-col cols="4" class="px-1 py-1">
                <datePicker
                  outlined
                  :inputValue="from_date"
                  :label="$t('from')"
                  :defaultType="'startOfMonth'"
                  @returnValue="from_date = $event"
                ></datePicker>
              </v-col>
              <v-col cols="4" class="px-1 py-1">
                <datePicker
                  outlined
                  :inputValue="to_date"
                  :label="$t('to')"
                  :defaultType="'endOfMonth'"
                  @returnValue="to_date = $event"
                ></datePicker>
              </v-col>
            </v-row>
          </v-col>
          <v-col cols="12" lg="4" class="px-1 py-1">
            <v-row justify="space-between" no-gutters>
              <v-col cols="6" class="px-1 py-1">
                  <v-text-field
                    clearable
                    dense
                    hide-details
                    outlined
                    :label="$t('partner_name')"
                    v-model="txtPartnerCode"
                    @keypress.enter="onSearchMaster"
                  ></v-text-field>
              </v-col>
              <v-col cols="3" class="px-1 py-1">
                <v-select
              dense
              cache-items
              hide-details
              outlined
              item-value="CODE"
              item-text="NAME"
              :label="$t('serial_no')"
              :items="serialNoList"
              v-model="lstSerial_No"
            ></v-select>
              </v-col>
             <v-col cols="3" class="px-1 py-1">
                 <v-select
              dense
              cache-items
              hide-details
              outlined
              item-value="CODE"
              item-text="NAME"
              :label="$t('form_no')"
              :items="fromNoList"
              v-model="lstFrom_No"
            ></v-select>
             </v-col> 
            </v-row>
          </v-col>
         

          <v-col lg="5" cols="12" class="px-1 py-1">
            <v-row justify="space-between" no-gutters>
              <v-col lg="4" cols="12" class="px-1 py-1">
                <v-text-field
                  clearable
                  outlined
                  dense
                  hide-details
                  :label="$t('total_amount')"
                  v-model="txtAmount"
                  number
                  format="###,###,###.##"
                  v-show="true"
                ></v-text-field>
              </v-col>
              <v-col lg="4" cols="12" class="px-1 py-1">
                <v-text-field
                  clearable
                  outlined
                  dense
                  hide-details
                  :label="$t('ar_amount')"
                  v-model="txtAR_Amount"
                  number
                  format="###,###,###.##"
                  v-show="true"
                ></v-text-field>
              </v-col>
              <v-col lg="4" cols="12" class="px-1 py-1">
                <v-text-field
                  clearable
                  outlined
                  dense
                  hide-details
                  :label="$t('gap_amount')"
                  v-model="txtGAP_Amount"
                  number
                  format="###,###,###.##"
                  v-show="true"
                ></v-text-field>
              </v-col>
            </v-row>
          </v-col>
        </v-row>
        <v-row no-gutters>
          <v-col cols="12">
            <DataGridView
              column-resizing-mode="widget"
              ref="grdMaster"
              :auto_load="false"
              select_mode="Multiple"
              :max_height="limitHeight"
              :header="headerGrid"
              @setDataSource="onAfterLoad"
              @selection-changed="selectionChanged"
              @onSelectionChanged="selectionDataChanged"
              sel_procedure="AC_SEL_60600701_NOCACHE"
              @cellClick="OncellClickGridLeft"
              :filter_paras="[
                this.selectedCompany,
                this.lstBizPlace,
                this.lstFrom_No,
                this.lstSerial_No,
                this.from_date,
                this.to_date,
                this.txtPartnerCode,
                this.lstVatTax
              ]"
              :update_paras="[]"
            />
          </v-col>
        </v-row>
        <!--v-row no-gutters class="px-1 py-1">
          
            <v-col cols="4">
              <div class="d-flex">
                <BaseButton icon_type="save" :btn_text="$t('save')" :disabled="btn_save_detail" @onclick="onSaveD" />

                <BaseButton
                icon_type="confirm"
                :btn_text="$t('confirm_ap')"
                @onclick="onConfirm"
              />
              <BaseButton
                icon_type="cancel"
                :btn_text="$t('cancel_ap')"
                @onclick=""
              />
              </div>
            </v-col>
            <v-col cols="8"></v-col>
        </v-row-->
        <v-row no-gutters class="px-1 py-1">
          <v-col cols="12">
            <DataGridView
              column-resizing-mode="widget"
              ref="grdDetails"
              :auto_load="false"
              select_mode="Single"
              :max_height="this.limitHeight"
              :header="detailsGrid"
              sel_procedure="AC_SEL_60600702_NOCACHE"
              :filter_paras="[this.txtMasterPK,this.lstVatTax]"
              upd_procedure="AC_UPD_60600703" 
              :update_paras="[
                      'TLG_CS_DEBITNOTE_SV_PK',
                      'FORM_NO',
                      'SERIAL_NO',
                      'INVOICE_NO',
                      'INVOICE_DATE',
                     
                    ]"
            />
          </v-col>
        </v-row>
      </v-col>
    </v-row>

    <!-- Copy To Dialog -->
    <v-dialog
      persistent
      id="copy-to-dialog"
      max-width="500"
      v-model="copyToDialog"
    >
      <v-card>
        <v-card-title class="headline primary-gradient white--text py-2">{{
          $t("copy_commoncode_to", "common")
        }}</v-card-title>
        <v-card-text class="pa-4 pb-2 d-flex flex-column align-space-between">
          <v-select
            cache-items
            dense
            hide-details
            outlined
            clearable
            class="pb-3"
            item-value="PK"
            item-text="TEXT"
            :label="$t('from_company')"
            :items="companyListDialog"
            v-model="selectedCompanyFrom"
          ></v-select>
          <v-select
            cache-items
            dense
            hide-details
            outlined
            class="pb-3"
            item-value="PK"
            item-text="TEXT"
            :label="$t('to_company')"
            :items="companyListDialog"
            v-model="selectedCompanyTo"
          ></v-select>
          <v-text-field
            clearable
            dense
            hide-details
            outlined
            class="pb-3"
            :label="$t('master_id')"
            v-model="selectedCopyMasterId"
          ></v-text-field>
          <v-checkbox
            dense
            hide-details
            class="my-0 py-0"
            true-value="Y"
            false-value="N"
            :label="$t('overwrite')"
            v-model="overWriteYN"
          ></v-checkbox>
        </v-card-text>
        <v-divider></v-divider>
        <v-card-actions>
          <span class="red--text">{{ copyResult }}</span>
          <v-spacer></v-spacer>
          <v-btn
            text
            :color="currentTheme"
            :disabled="isProcessing"
            @click="copyToDialog = false"
            >{{ $t("cancel", "common") }}</v-btn
          >
          <v-btn
            depressed
            class="white--text"
            :color="currentTheme"
            :disabled="isProcessing"
            :loading="isProcessing"
            @click="onProcessConfirm('copy')"
            >{{ $t("copy", "common") }}</v-btn
          >
        </v-card-actions>
      </v-card>
    </v-dialog>
  </v-container>
</template> 
<script>
import CommonCode from "@/components/part/sy/co/syco001_common_code";

import Swal from "sweetalert2/dist/sweetalert2.js";
import "sweetalert2/src/sweetalert2.scss";

export default {
  layout: "default",
  middleware: "user",

  components: { CommonCode },

  data: () => ({
    companyList: [],
    companyListDialog: [],
    selectedCompanyFrom: null,
    selectedCompanyTo: null,
    selectedCopyMasterId: "",
    overWriteYN: "N",
    copyResult: "",
    selectedCompany: "ALL",
    selectedCompanyDetail: "ALL",
    txtPartnerCode: "",
    searchDetailCode: "",
    selectedMasterCode: [],
    filterDatas: [{ col: "USE_YN", val: "Y" }],
    selectedUse_YN: "Y",
    copyToDialog: false,
    mastercode: "",
    month: "",
    from_date: "",
    to_date: "",
    headerDetailModel: null,
    bizPlaceList: [],
    lstBizPlace: "",
    lstFrom_No: "",
    fromNoList: [],
    lstSerial_No: "",
    serialNoList: [],
    headerGrid: [],
    detailsGrid: [],
    txtMasterPK: "",
    lstMasterPK: "",
    selectedItemKeys: [],
    txtAmount: 0,
    txtAR_Amount: 0,
    txtGAP_Amount: 0,
    returnRows: 0,
    vatTaxList: [],
    lstVatTax:"",
    LST_PK: "",
    btn_save_detail: false,
  }),

  watch: {
    selectedUse_YN(value) {
      this.filterDatas = [{ col: "USE_YN", val: value }];
      this.$nextTick(() => {
        this.$refs.detailPanel.filterResult();
      });
    },
    month(val) {
      if (val) {
        this.from_date = val + "01";
        this.to_date = val + this._maxDateOfMonth(val);
      }
    },
  },

  created() {
    this.selectedCompany = this.user.TCO_COMPANY_PK;
    this.selectedCompanyDetail = this.user.TCO_COMPANY_PK;
    this.getCompanyList();
    this.itemInfoHeader();
  },

  computed: {
    user: function () {
      return this.$store.getters["auth/user"];
    },
    heightMaster() {
      return this.windowHeight * 0.41;
    },
    heightDetail() {
      return this.windowHeight * 0.41;
    },
    widthButton() {
      return this.windowWidth * 0.4;
    },
    set: function (newval) {
      return newval;
    },
    limitHeight() {
      return this.windowHeight * 0.38;
    },
  },

  mounted() {},

  filters: {
    formatOrg(value, orgList) {
      let text = "";
      const found = orgList.find((item) => item.PK === value);
      if (found) {
        text = found.TEXT.replace(/\./g, "");
      }
      return text;
    },
  },

  methods: {
    async getCompanyList() {
      /*const result = await this._getCompany();
        if(result) {
          this.companyList = result;
          this.companyListDialog = [...result];
          try{ this.selectedCompanyFrom = this.companyListDialog[0].PK; } catch{}

          this.companyList.unshift({ PK:'ALL', TEXT: this.$t("select_all", "common") })

        } else {
          this.companyList = []
        }*/

      const dso_company_list = {
        type: "list",
        selpro: "SYS_SEL_LIST_COMPANY",
        para: [this.user.PK],
      };
      this.companyList = await this._dsoCall(dso_company_list, "select", false);
      this.selectedCompanyFrom = this.companyList[0].PK;

      const dso_bizplace_list = {
        type: "list",
        selpro: "SYS_SEL_BIZ_PLACE_V2",
        para: [this.selectedCompanyFrom, this.user.PK],
      };
      this.bizPlaceList = await this._dsoCall(
        dso_bizplace_list,
        "select",
        false
      );
      if (this.bizPlaceList.length > 0) {
        this.lstBizPlace = this.bizPlaceList[0].PK;
      }
      const dso_from_no = {
        type: "list",
        selpro: "AC_FORM_NO_EI_V2",
        para: [this.selectedCompanyFrom, this.lstBizPlace],
      };
      this.fromNoList = await this._dsoCall(dso_from_no, "select", false);
      this.lstFrom_No = this.fromNoList[0].CODE;

      const dso_serial_no = {
        type: "list",
        selpro: "AC_SERIAL_NO_EI_V2",
        para: [this.selectedCompanyFrom, this.lstBizPlace],
      };
      this.serialNoList = await this._dsoCall(dso_serial_no, "select", false);
      this.lstSerial_No = this.serialNoList[0].CODE;

      const dso_vatrate_list = {
        type: "list",
        selpro: "AC_GET_VAT_EI",
        para: [this.selectedCompanyFrom, "ACCR0110"],
      };
      this.vatTaxList = await this._dsoCall(dso_vatrate_list, "select", false);
      this.lstVatTax = "10"; //this.vatTaxList[0].PK
    },

    onSearchMaster() {
      //this.calculateAmount();
        this.$refs.grdDetails.Clear();
        this.$refs.grdMaster.loadData();
    },
    onSearchDetail() {
      this.$refs.grdDetails.loadData();
    },

    onSaveD()
    {
      this.$refs.grdDetails.saveData();

    },
    //-------------------------------------------------------------------------------------
    async  onConfirm(){

      this.LST_PK = "";
      var arrRowSelected =  this.$refs.grdMaster.getSelectRowsData();
      for(var i = 0; i < arrRowSelected.length; i++){
        this.LST_PK += arrRowSelected[i].TLG_CS_DEBITNOTE_M_PK + (i<(arrRowSelected.length-1) ? "," : "");
      }
      console.log(this.LST_PK);
      const dso = {
        type: "process",
        updpro: "AC_PRO_6050009_CF",
        para: [  this.LST_PK,

        ],
      };
      const result = await this._dsoCall(dso, "process", true);
     /* if (result.length > 0) {
        this.onSearchMaster();
      }*/
    },
      //-------------------------------------------------------------------------------------
      async  onCancel(){

      this.LST_PK = "";
      var arrRowSelected =  this.$refs.grdMaster.getSelectRowsData();
      for(var i = 0; i < arrRowSelected.length; i++){
        this.LST_PK += arrRowSelected[i].TLG_CS_DEBITNOTE_M_PK + (i<(arrRowSelected.length-1) ? "," : "");
      }
      console.log(this.LST_PK);
      const dso = {
        type: "process",
        updpro: "AC_PRO_6050009_CANCEL",
        para: [  this.LST_PK,

        ],
      };
      const result = await this._dsoCall(dso, "process", true);
      /* if (result.length > 0) {
        this.onSearchMaster();
      }*/
      },
    //--------------------------------------------------------------------------------------
    async onProcessConfirm(action) {
      this.actionProcess = action;
      //this.actionDialog = true;

      let promise = Swal.fire({
        icon: "question",
        title: this.$t(`do_you_want_to_${action.toLowerCase()}`),
        showCancelButton: true,
        confirmButtonText: this.$t("yes"),
        cancelButtonText: this.$t("no"),
      }).then((result) => {
        if (result.isConfirmed) {
          this.onCopy();
        }
      });

      await promise;
    },

    async onCopy() {
      if (this.selectedCompanyTo === this.selectedCompanyFrom) {
        return this.showNotification(
          "danger",
          this.$t("copy_failed", "common"),
          this.$t("cannot_select_same_company", "common")
        );
      }
      if (!this.selectedCompanyTo) {
        return this.showNotification(
          "danger",
          this.$t("copy_failed", "common"),
          this.$t("must_select_from_company", "common")
        );
      }
      if (!this.selectedCopyMasterId) {
        return this.showNotification(
          "danger",
          this.$t("copy_failed", "common"),
          this.$t("must_input_master_code", "common")
        );
      }

      const dso = {
        type: "process",
        updpro: "sys_pro_syco001_copy_code",
        para: [
          this.selectedCompanyFrom,
          this.selectedCompanyTo,
          this.selectedCopyMasterId,
          this.overWriteYN,
        ],
      };

      const result = await this._dsoCall(dso, "process", true);
      if (result) {
        const rtn = result[0].RTN;
        this.copyToDialog = false;
        //this.copyResult =  this.$t( rtn);
      }
    },

    onAddNewMaster() {
      this.$refs.masterPanel.onAddNew();
    },

    onSaveMaster() {
      this.$refs.masterPanel.onSave();
    },

    onDeleteMaster() {
      this.$refs.masterPanel.onDeleteConfirm();
    },

    onAddNewDetail() {
      this.$refs.detailPanel.onAddNew();
    },

    onSaveDetail() {
      this.$refs.detailPanel.onSave();
    },

    onDeleteDetail() {
      this.$refs.detailPanel.onDeleteConfirm();
    },
    async onChangeCompany() {
      this.bizPlaceList = [];
      const dso_bizplace_list = {
        type: "list",
        selpro: "SYS_SEL_BIZ_PLACE_v2",
        para: [this.selectedCompanyFrom, this.user.PK],
      };
      this.bizPlaceList = await this._dsoCall(
        dso_bizplace_list,
        "select",
        false
      );
      if (this.bizPlaceList.length > 0) {
        this.lstBizPlace = this.bizPlaceList[0].PK;
      }
      this.fromNoList = [];
      const dso_from_no = {
        type: "list",
        selpro: "AC_FORM_NO_EI_V2",
        para: [this.selectedCompanyFrom, this.lstBizPlace],
      };
      this.fromNoList = await this._dsoCall(dso_from_no, "select", false);
      if (this.fromNoList.length > 0) {
        this.lstFrom_No = this.fromNoList[0].CODE;
      }

      this.serialNoList = [];
      const dso_serial_no = {
        type: "list",
        selpro: "AC_SERIAL_NO_EI_V2",
        para: [this.selectedCompanyFrom, this.lstBizPlace],
      };
      this.serialNoList = await this._dsoCall(dso_serial_no, "select", false);
      if (this.serialNoList.length > 0) {
        this.lstSerial_No = this.serialNoList[0].CODE;
      }
    },
    async onChangeBizPlace() {
      this.fromNoList = [];
      const dso_from_no = {
        type: "list",
        selpro: "AC_FORM_NO_EI_V2",
        para: [this.selectedCompanyFrom, this.lstBizPlace],
      };
      this.fromNoList = await this._dsoCall(dso_from_no, "select", false);
      if (this.fromNoList.length > 0) {
        this.lstFrom_No = this.fromNoList[0].CODE;
      }

      this.serialNoList = [];
      const dso_serial_no = {
        type: "list",
        selpro: "AC_SERIAL_NO_EI_V2",
        para: [this.selectedCompanyFrom, this.lstBizPlace],
      };
      this.serialNoList = await this._dsoCall(dso_serial_no, "select", false);
      if (this.serialNoList.length > 0) {
        this.lstSerial_No = this.serialNoList[0].CODE;
      }
    },
    itemInfoHeader() {
      const self = this;
      this.headerGrid = [
        {
          dataField: "ROWNUM",
          caption: this.$t("stt"),
          width: "50",
        },
        {
          dataField: "SELLEMEN_CYCLE",
          caption: this.$t("sellemen_cycle"),
          width: "50",
        },
        {
          dataField: "YYYYMM", // AC_NM
          caption: this.$t("month"),
          width: "50",
        },
        {
          dataField: "TR_DATE",
          caption: this.$t("tr_date"),
          width: "80",
        },
        {
          dataField: "PARTNER_ID",
          caption: this.$t("partner_id"),
          width: "100",
        },
        {
          dataField: "PARTNER_NAME",
          caption: this.$t("partner_name"),
          width: "250",
        },
        {
          dataField: "QTY",
          caption: this.$t("qty"),
          width: "80",
          customizeText: function ({ value }) {
            return `${self._formatNumber(value, 2)}`;
          },
        },
        {
          dataField: "AMT",
          width: "130",
          caption: this.$t("amt"),
          customizeText: function ({ value }) {
            return `${self._formatNumber(value, 0)}`;
          },
        },
        {
          dataField: "VOUCHER_NO",
          caption: this.$t("voucher_no"),
          width: "100",
        },
        {
          dataField: "SEQ",
          caption: this.$t("seq"),
        },
        // {
        //   dataField: "FORM_NO",
        //   caption: this.$t("form_no"),
        // },
        // {
        //   dataField: "SERAIL_NO",
        //   caption: this.$t("serail_no"),
        // },
        // {
        //   dataField: "INVOICE_NO",
        //   caption: this.$t("invoice_no"),
        // },
        {
          dataField: "EI_STATUS",
          caption: this.$t("ei_status"),
        },
        {
          dataField: "AR_AMOUNT",
          width: "130",
          caption: this.$t("ar_amount"),
          customizeText: function ({ value }) {
            return `${self._formatNumber(value, 0)}`;
          },
        },
        {
          dataField: "GAP_AMOUNT",
          width: "130",
          caption: this.$t("gap_amount"),
          customizeText: function ({ value }) {
            return `${self._formatNumber(value, 0)}`;
          },
        },
      ];
      this.detailsGrid = [
        {
          dataField: "NUM",
          caption: this.$t("num"),
          width: "30",
        },
        
        {
          dataField: "ITEM_CODE", // AC_NM
          caption: this.$t("item_code"),
          width: "150",
        },
        {
          dataField: "ITEM_NAME",
          caption: this.$t("item_name"),
          width: "100",
        },
        {
          dataField: "ITEM_LNAME",
          caption: this.$t("item_lname"),
          width: "150",
        },
        {
          dataField: "UOM",
          caption: this.$t("uom"),
          width: "50",
        },
        {
          dataField: "QTY",
          caption: this.$t("qty"),
          width: "100",
          customizeText: function ({ value }) {
            return `${self._formatNumber(value, 2)}`;
          },
        },
        {
          dataField: "U_PRICE",
          caption: this.$t("u_price"),
          width: "100",
          customizeText: function ({ value }) {
            return `${self._formatNumber(value, 0)}`;
          },
        },
        {
          dataField: "AMT",
          caption: this.$t("amt"),
          width: "120",
          customizeText: function ({ value }) {
            return `${self._formatNumber(value, 0)}`;
          },
        },
        {
          dataField: "AC_CD",
          caption: this.$t("ac_cd"),
          width: "50",
        },
        {
          dataField: "AC_NM",
          caption: this.$t("ac_nm"),
          width: "150",
        },
      ];
    },
    OncellClickGridLeft(e) {
      this.txtMasterPK = e.data.TLG_CS_DEBITNOTE_M_PK;
      this.onSearchDetail();
    },

    selectionChanged(data) {
      this.selectedItemKeys = data.selectedRowKeys;
    },
    selectionDataChanged({ selectedRowsData }) {
      this.selectedItemKeys = selectedRowsData;
    },
    async onConfirmM() {
      this.lstMasterPK = "";
      for (let i = 0; i < this.selectedItemKeys.length; i++) {
        this.lstMasterPK +=
          this.selectedItemKeys[i].TLG_CS_DEBITNOTE_M_PK + ",";
      }
      const dso = {
        type: "process",
        updpro: "AC_PRO_6060069_DEBITNOTE",
        para: [
          this.lstMasterPK,
          this.lstFrom_No,
          this.lstSerial_No,
          this.txtPartnerCode,
          this.lstVatTax
        ],
      };
      const result = await this._dsoCall(dso, "process", true);
      if (result.length > 0) {
        this.onSearchMaster();
      }
    },

   
   
    
    onAmout() {
      this.txtAmount = 0;
      let itemsCount = this.$refs.grdMaster.getDataSource().length;
      if (itemsCount > 0) {
        for (let i = 0; i < itemsCount; i++) {
          this.txtAmount += this.$refs.grdMaster.getDataSource()[0].AMT;
        }
      }
      this.txtAmount = this._formatNumber(this.txtAmount);
    },
    async calculateAmount() {
      this.isProcessing = true;
      this.$axios
        .$post("dso/callproc", {
          proc: "AC_SEL_6060069_DEBITNOTE_AMT",
          para: [
            this.selectedCompany,
            this.lstBizPlace,
            this.lstFrom_No,
            this.lstSerial_No,
            this.from_date,
            this.to_date,
            this.txtPartnerCode
            
          ],
        })
        .then((res) => {
          if (res.data) {
            const value = res.data[0];

            this.txtAmount = this._formatNumber(value.AMT, 0);
            this.txtAR_Amount = this._formatNumber(value.AR_AMOUNT, 0);
            this.txtGAP_Amount = this._formatNumber(value.GAP_AMOUNT, 0);
            this.$refs.grdDetails.Clear();
            this.$refs.grdMaster.loadData();
          }
        });
    },
    onAfterLoad()
    {
      let l_Amt = 0, l_Ar_Amt = 0, l_Gap_Amt = 0;
      for (let i = 0; i< this.$refs.grdMaster.getDataSource().length; i++)
      {
        l_Amt += this.$refs.grdMaster.getDataSource()[i].AMT;
        l_Ar_Amt += this.$refs.grdMaster.getDataSource()[i].AR_AMOUNT;
        l_Gap_Amt += this.$refs.grdMaster.getDataSource()[i].GAP_AMOUNT;
      }
      this.returnRows = this.$refs.grdMaster.getDataSource().length;
      this.txtAmount = this._formatNumber(l_Amt, 0);
      this.txtAR_Amount = this._formatNumber(l_Ar_Amt, 0);
      this.txtGAP_Amount = this._formatNumber(l_Gap_Amt, 0);
       this.txtGAP_Amount = this._formatNumber2(12345668.21555, 5);
    },
  },
};
</script>
