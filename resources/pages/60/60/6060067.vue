<template>
  <v-container fluid class="px-0 pt-0">
    <v-row>
      <v-col cols="12">
        <v-card>
          <v-container fluid>
            <v-row dense>
              <v-col cols="4">
                <v-select
                  dense
                  outlined
                  hide-details
                  item-value="PK"
                  item-text="TEXT"
                  :label="$t('company')"
                  :items="companyList"
                  v-model="selectedCompany"
                  class="white"
                >
                </v-select>
              </v-col>
              <v-col cols="2">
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
                ></v-select>
              </v-col>
              <v-col cols="2">
                <v-select
                  dense
                  outlined
                  hide-details
                  :rules="validationRule.require"
                  item-value="CODE"
                  item-text="NAME"
                  :label="$t('amount_type')"
                  :items="amountTypeList"
                  v-model="lstAmountType"
                ></v-select>
              </v-col>
              <v-col cols="3" class="px-1 py-1">
                  <v-row  justify="space-between" no-gutters>
                      <v-col md="5">
                        <base-date-picker
                          outlined
                          v-model="Month_fr"
                          month
                          default
                        >
                        </base-date-picker>
                      </v-col>
                      <v-col md="7" class="pl-2">
                        <v-select
                          dense
                          outlined
                          hide-details
                          :rules="validationRule.require"
                          item-value="CODE"
                          item-text="NAME"
                          :label="$t('Type')"
                          :items="typeList"
                          v-model="lstType"
                          @change="onSearch"
                        ></v-select>
                      </v-col>
                    </v-row>
                </v-col>
              <v-col cols="2"> </v-col>
            </v-row>
            <v-row dense>
              <v-col cols="4">
                <v-text-field  dense outlined hide-details readonly @dblclick="openPartnerDialog" :label="$t('partner_id', 'common')" v-model="txtPartnerName">
                  <template v-slot:append>
                    <v-tooltip bottom>
                      <template v-slot:activator="{ on }">
                        <v-icon v-on="on" :color="currentTheme" @click="openPartnerDialog">mdi-window-restore</v-icon>
                      </template>
                      <span>{{ $t('show_account', 'common') }}</span>
                    </v-tooltip>
                    <v-tooltip bottom>
                      <template v-slot:activator="{ on }">
                        <v-icon v-on="on" :color="currentTheme" @click="txtPartnerPK = '', txtPartnerID = '', txtPartnerName = '' ">mdi-eraser</v-icon>
                      </template>
                      <span>{{ $t('reset', 'common') }}</span>
                    </v-tooltip>
                  </template>
                </v-text-field>
              </v-col>

              <v-col cols="4">
                <v-text-field  dense outlined hide-details readonly @dblclick="openAccountDialog" :label="$t('account_code', 'common')" v-model="txtAccountName">
                  <template v-slot:append>
                    <v-tooltip bottom>
                      <template v-slot:activator="{ on }">
                        <v-icon v-on="on" :color="currentTheme" @click="openAccountDialog">mdi-window-restore</v-icon>
                      </template>
                      <span>{{ $t('show_account', 'common') }}</span>
                    </v-tooltip>
                    <v-tooltip bottom>
                      <template v-slot:activator="{ on }">
                        <v-icon v-on="on" :color="currentTheme" @click="txtAccountPK = '', txtAccountCode = '', txtAccountName = '' ">mdi-eraser</v-icon>
                      </template>
                      <span>{{ $t('reset', 'common') }}</span>
                    </v-tooltip>
                  </template>
                </v-text-field>
              </v-col>
              <v-col cols="2">
                <v-select
                  dense
                  outlined
                  hide-details
                  :rules="validationRule.require"
                  item-value="CODE"
                  item-text="NAME"
                  :label="$t('currency')"
                  :items="currencyList"
                  v-model="lstCurrency"
                ></v-select>
              </v-col>
              <v-col cols="2">
                <div class="d-flex justify-end">
                    <BaseButton icon_type="search" :btn_text="$t('search')" @onclick="onSearch" :disabled="isProcessing" />
                    <BaseButton icon_type="excel" :btn_text="$t('excel')" @onclick="onExportExcel" :disabled="isProcessing" />
                </div>
                <!-- <v-tooltip bottom>
                  <template v-slot:activator="{ on }">
                    <v-btn
                      icon
                      tile
                      :color="currentTheme"
                      :disabled="isProcessing"
                      @click="onSearch"
                      v-on="on"
                    >
                      <v-icon>mdi-magnify</v-icon>
                    </v-btn>
                  </template>
                  <span>{{ $t("search") }}</span>
                </v-tooltip>
                <v-tooltip bottom>
                  <template v-slot:activator="{ on }">
                    <v-btn
                      icon
                      tile
                      color="success"
                      :disabled="isProcessing"
                      @click="onExportExcel"
                      v-on="on"
                    >
                      <v-icon>mdi-file-excel</v-icon>
                    </v-btn>
                  </template>
                  <span>{{ $t("export_excel") }}</span>
                </v-tooltip> -->
              </v-col>
            </v-row>
            <partner-dialog
              ref="partnerDialog"
              @callBackData="mappingPartner"
            ></partner-dialog>
          </v-container>
          <account-dialog
            ref="accountDialog"
            @returnAccountInfo="mappingAccount"
            :acc_type="sel_SumPos"
          ></account-dialog>
        </v-card>
      </v-col>
    </v-row>

    <v-row align="center">
      <v-col cols="12">
        <v-card v-resize="onResize">
          <DataGridView
            ref="grdHeader"
            :header="getHeader"
            sel_procedure="AC_SEL_6060067_NO_CACHE"
            select_mode="Single"
            :filter_paras="[
              this.selectedCompany,
              this.lstBizPlace,
              this.lstType,
              this.Month_fr,
              this.txtAccountPK,
              this.txtPartnerPK,
              this.lstCurrency,
              this.lstAmountType,
            ]"
            upd_procedure=""
            :update_paras="[]"
            :is_allow_paste="false"
            :max_height="limitHeight"
            @row-updated="onCellChanged"
            :onCellPrepared="onSelectionChanged"
          />
        </v-card>
      </v-col>
    </v-row>
  </v-container>
</template>

<script>
import { DxGroupItem } from "devextreme-vue/data-grid";
export default {
  layout: "default",
  middleware: "user",
  /*--------------- components ------------------------------*/
  components: {
    partnerDialog: () => import("@/components/dialog/PartnerDialog"),
    accountDialog: () => import("@/components/dialog/AccountDialog"),
    DateControl: () => import("@/components/control/DateControl"),
    DxGroupItem,
  },
  /*--------------- data ------------------------------*/
  data: () => ({
    actionDialog: false,
    companyList: [],
    Month_fr: "",
    Month_to: "",
    selectedCompany: "ALL",
    txtPartnerID: "",
    txtPartnerName: "",
    txtPartnerPK: "",
    txtAccountName: "",
    txtAccountID: "",
    txtAccountPK: "",
    dataList: [],
    selectList: [],
    beforeDataUpdate: [],
    bizPlaceList: [],
    lstBizPlace: "",
    lstAmountType: "",
    lstType: "",
    sel_SumPos: "%",
    currencyList: [],
    lstCurrency: "",
    bookCcyList: [],
  }),

  /*--------------- created ------------------------------*/
  created() {
    this.selectedCompany = this.user.TCO_COMPANY_PK;
    this.getCompanyList();
    this.getCommonInit();
  },

  /*--------------- computed ------------------------------*/

  computed: {
    user: function () {
      return this.$store.getters["auth/user"];
    },
    limitHeight() {
      return this.windowHeight - 220;
    },
    amountTypeList() {
      return [
        { CODE: "BOOK", NAME: this.$t("book") },
        { CODE: "TRANS-BOOK", NAME: this.$t("trans_book") },
      ];
    },
    typeList() {
      return [
        { CODE: "3M", NAME: "3 Month" },
        { CODE: "6M", NAME: "6 Month" },
        { CODE: "9M", NAME: "9 Month" },
        { CODE: "12M", NAME: "12 Month" },
      ];
    },

    getHeader() {
      const self = this;
      let head1 = [];
      var d = new Date();
      var yy, mm;
      if (this.Month_fr === "") {
        var d = new Date();
        yy = d.getFullYear();
        mm = d.getMonth() + 1;
      } else {
        yy = this.Month_fr.substr(0, 4); //d.getFullYear();
        mm = this.Month_fr.substr(4, 2); //d.getMonth();
      }
      if (this.lstType == "3M" || this.lstType == "") {
        head1 = [
          { dataField: "CONSIGNOR_ID", caption: this.$t('consignor_id') },
          { dataField: "CONSIGNOR_NAME", caption: this.$t("consignor_name") },
          { dataField: "BIZ_PLACE", caption: this.$t("biz_place") },
          {
            caption: this.$t("opening"),
            alignment: "center",
            columns: [
              {
                caption: this.$t("ar_begin"),
                alignment: "center",
                columns: [
                  {
                    dataField: "OPENING",
                    caption: this.$t("이월"),
                    customizeText: function ({ value }) {
                      return `${self._formatNumber(value, 0)}`;
                    },
                  },
                ],
              },
            ],
          },
          {
            caption: this.$t("sum"),
            alignment: "center",
            columns: [
              {
                caption: this.$t("ar"),
                alignment: "center",
                columns: [
                  {
                    dataField: "SUM_AR",
                    caption: this.$t("매출"),
                    customizeText: function ({ value }) {
                      return `${self._formatNumber(value, 0)}`;
                    },
                  },
                ],
              },
              {
                caption: this.$t("collection"),
                alignment: "center",
                columns: [
                  {
                    dataField: "SUM_COLLECTION",
                    caption: this.$t("입금"),
                    customizeText: function ({ value }) {
                      return `${self._formatNumber(value, 0)}`;
                    },
                  },
                ],
              },
              {
                caption: this.$t("ar_ending"),
                alignment: "center",
                columns: [
                  {
                    dataField: "SUM_AR_ENDING",
                    caption: this.$t("미수"),
                    customizeText: function ({ value }) {
                      return `${self._formatNumber(value, 0)}`;
                    },
                  },
                ],
              },
            ],
          },
          {
            caption: this.$t(this.onCheckMonth(mm, yy, 2)),
            alignment: "center",
            columns: [
              {
                caption: this.$t("ar"),
                alignment: "center",
                columns: [
                  {
                    dataField: "M1_AR",
                    caption: this.$t("매출"),
                    customizeText: function ({ value }) {
                      return `${self._formatNumber(value, 0)}`;
                    },
                  },
                ],
              },
              {
                caption: this.$t("collection"),
                alignment: "center",
                columns: [
                  {
                    dataField: "M1_COLLECTION",
                    caption: this.$t("입금"),
                    customizeText: function ({ value }) {
                      return `${self._formatNumber(value, 0)}`;
                    },
                  },
                ],
              },
              {
                caption: this.$t("ar_ending"),
                alignment: "center",
                columns: [
                  {
                    dataField: "M1",
                    caption: this.$t("미수"),
                    customizeText: function ({ value }) {
                      return `${self._formatNumber(value, 0)}`;
                    },
                  },
                ],
              },
            ],
          },
          {
            caption: this.$t(this.onCheckMonth(mm, yy, 1)),
            alignment: "center",
            columns: [
              {
                caption: this.$t("ar"),
                alignment: "center",
                columns: [
                  {
                    dataField: "M2_AR",
                    caption: this.$t("매출"),
                    customizeText: function ({ value }) {
                      return `${self._formatNumber(value, 0)}`;
                    },
                  },
                ],
              },
              {
                caption: this.$t("collection"),
                alignment: "center",
                columns: [
                  {
                    dataField: "M2_COLLECTION",
                    caption: this.$t("입금"),
                    customizeText: function ({ value }) {
                      return `${self._formatNumber(value, 0)}`;
                    },
                  },
                ],
              },
              {
                caption: this.$t("ar_ending"),
                alignment: "center",
                columns: [
                  {
                    dataField: "M2_AR_ENDING",
                    caption: this.$t("미수"),
                    customizeText: function ({ value }) {
                      return `${self._formatNumber(value, 0)}`;
                    },
                  },
                ],
              },
            ],
          },
          {
            caption: this.$t(this.onCheckMonth(mm, yy, 0)),
            alignment: "center",
            columns: [
              {
                caption: this.$t("ar"),
                alignment: "center",
                columns: [
                  {
                    dataField: "M3_AR",
                    caption: this.$t("매출"),
                    customizeText: function ({ value }) {
                      return `${self._formatNumber(value, 0)}`;
                    },
                  },
                ],
              },
              {
                caption: this.$t("collection"),
                alignment: "center",
                columns: [
                  {
                    dataField: "M3_COLLECTION",
                    caption: this.$t("입금"),
                    customizeText: function ({ value }) {
                      return `${self._formatNumber(value, 0)}`;
                    },
                  },
                ],
              },
              {
                caption: this.$t("ar_ending"),
                alignment: "center",
                columns: [
                  {
                    dataField: "M3_AR_ENDING",
                    caption: this.$t("미수"),
                    customizeText: function ({ value }) {
                      return `${self._formatNumber(value, 0)}`;
                    },
                  },
                ],
              },
            ],
          },
        ];
      } else if (this.lstType == "6M") {
        head1 = [
          { dataField: "CONSIGNOR_ID", caption: this.$t('consignor_id') },
          { dataField: "CONSIGNOR_NAME", caption: this.$t("consignor_name") },
          { dataField: "BIZ_PLACE", caption: this.$t("biz_place") },
          {
            caption: this.$t("opening"),
            alignment: "center",
            columns: [
              {
                caption: this.$t("ar_begin"),
                alignment: "center",
                columns: [
                  {
                    dataField: "OPENING",
                    caption: this.$t("이월"),
                    customizeText: function ({ value }) {
                      return `${self._formatNumber(value, 0)}`;
                    },
                  },
                ],
              },
            ],
          },
          {
            caption: this.$t("SUM"),
            alignment: "center",
            columns: [
              {
                caption: this.$t("ar"),
                alignment: "center",
                columns: [
                  {
                    dataField: "SUM_AR",
                    caption: this.$t("매출"),
                    customizeText: function ({ value }) {
                      return `${self._formatNumber(value, 0)}`;
                    },
                  },
                ],
              },
              {
                caption: this.$t("collection"),
                alignment: "center",
                columns: [
                  {
                    dataField: "SUM_COLLECTION",
                    caption: this.$t("입금"),
                    customizeText: function ({ value }) {
                      return `${self._formatNumber(value, 0)}`;
                    },
                  },
                ],
              },
              {
                caption: this.$t("ar_ending"),
                alignment: "center",
                columns: [
                  {
                    dataField: "SUM_AR_ENDING",
                    caption: this.$t("미수"),
                    customizeText: function ({ value }) {
                      return `${self._formatNumber(value, 0)}`;
                    },
                  },
                ],
              },
            ],
          },
          {
            caption: this.$t(this.onCheckMonth(mm, yy, 5)),
            alignment: "center",
            columns: [
              {
                caption: this.$t("ar"),
                alignment: "center",
                columns: [
                  {
                    dataField: "M1_AR",
                    caption: this.$t("매출"),
                    customizeText: function ({ value }) {
                      return `${self._formatNumber(value, 0)}`;
                    },
                  },
                ],
              },
              {
                caption: this.$t("collection"),
                alignment: "center",
                columns: [
                  {
                    dataField: "M1_COLLECTION",
                    caption: this.$t("입금"),
                    customizeText: function ({ value }) {
                      return `${self._formatNumber(value, 0)}`;
                    },
                  },
                ],
              },
              {
                caption: this.$t("ar_ending"),
                alignment: "center",
                columns: [
                  {
                    dataField: "M1_AR_ENDING",
                    caption: this.$t("미수"),
                    customizeText: function ({ value }) {
                      return `${self._formatNumber(value, 0)}`;
                    },
                  },
                ],
              },
            ],
          },
          {
            caption: this.$t(this.onCheckMonth(mm, yy, 4)),
            alignment: "center",
            columns: [
              {
                caption: this.$t("ar"),
                alignment: "center",
                columns: [
                  {
                    dataField: "M2_AR",
                    caption: this.$t("매출"),
                    customizeText: function ({ value }) {
                      return `${self._formatNumber(value, 0)}`;
                    },
                  },
                ],
              },
              {
                caption: this.$t("collection"),
                alignment: "center",
                columns: [
                  {
                    dataField: "M2_COLLECTION",
                    caption: this.$t("입금"),
                    customizeText: function ({ value }) {
                      return `${self._formatNumber(value, 0)}`;
                    },
                  },
                ],
              },
              {
                caption: this.$t("ar_ending"),
                alignment: "center",
                columns: [
                  {
                    dataField: "M2_AR_ENDING",
                    caption: this.$t("미수"),
                    customizeText: function ({ value }) {
                      return `${self._formatNumber(value, 0)}`;
                    },
                  },
                ],
              },
            ],
          },
          {
            caption: this.$t(this.onCheckMonth(mm, yy, 3)),
            alignment: "center",
            columns: [
              {
                caption: this.$t("ar"),
                alignment: "center",
                columns: [
                  {
                    dataField: "M3_AR",
                    caption: this.$t("매출"),
                    customizeText: function ({ value }) {
                      return `${self._formatNumber(value, 0)}`;
                    },
                  },
                ],
              },
              {
                caption: this.$t("collection"),
                alignment: "center",
                columns: [
                  {
                    dataField: "M3_COLLECTION",
                    caption: this.$t("입금"),
                    customizeText: function ({ value }) {
                      return `${self._formatNumber(value, 0)}`;
                    },
                  },
                ],
              },
              {
                caption: this.$t("ar_ending"),
                alignment: "center",
                columns: [
                  {
                    dataField: "M3_AR_ENDING",
                    caption: this.$t("미수"),
                    customizeText: function ({ value }) {
                      return `${self._formatNumber(value, 0)}`;
                    },
                  },
                ],
              },
            ],
          },
          {
            caption: this.$t(this.onCheckMonth(mm, yy, 2)),
            alignment: "center",
            columns: [
              {
                caption: this.$t("ar"),
                alignment: "center",
                columns: [
                  {
                    dataField: "M4_AR",
                    caption: this.$t("매출"),
                    customizeText: function ({ value }) {
                      return `${self._formatNumber(value, 0)}`;
                    },
                  },
                ],
              },
              {
                caption: this.$t("collection"),
                alignment: "center",
                columns: [
                  {
                    dataField: "M4_COLLECTION",
                    caption: this.$t("입금"),
                    customizeText: function ({ value }) {
                      return `${self._formatNumber(value, 0)}`;
                    },
                  },
                ],
              },
              {
                caption: this.$t("ar_ending"),
                alignment: "center",
                columns: [
                  {
                    dataField: "M4_AR_ENDING",
                    caption: this.$t("미수"),
                    customizeText: function ({ value }) {
                      return `${self._formatNumber(value, 0)}`;
                    },
                  },
                ],
              },
            ],
          },
          {
            caption: this.$t(this.onCheckMonth(mm, yy, 1)),
            alignment: "center",
            columns: [
              {
                caption: this.$t("ar"),
                alignment: "center",
                columns: [{ dataField: "M5_AR", caption: this.$t("매출") }],
              },
              {
                caption: this.$t("collection"),
                alignment: "center",
                columns: [
                  {
                    dataField: "M5_COLLECTION",
                    caption: this.$t("입금"),
                    customizeText: function ({ value }) {
                      return `${self._formatNumber(value, 0)}`;
                    },
                  },
                ],
              },
              {
                caption: this.$t("ar_ending"),
                alignment: "center",
                columns: [
                  {
                    dataField: "M5_AR_ENDING",
                    caption: this.$t("미수"),
                    customizeText: function ({ value }) {
                      return `${self._formatNumber(value, 0)}`;
                    },
                  },
                ],
              },
            ],
          },
          {
            caption: this.$t(this.onCheckMonth(mm, yy, 0)),
            alignment: "center",
            columns: [
              {
                caption: this.$t("ar"),
                alignment: "center",
                columns: [{ dataField: "M6_AR", caption: this.$t("매출") }],
              },
              {
                caption: this.$t("collection"),
                alignment: "center",
                columns: [
                  {
                    dataField: "M6_COLLECTION",
                    caption: this.$t("입금"),
                    customizeText: function ({ value }) {
                      return `${self._formatNumber(value, 0)}`;
                    },
                  },
                ],
              },
              {
                caption: this.$t("ar_ending"),
                alignment: "center",
                columns: [
                  {
                    dataField: "M6_AR_ENDING",
                    caption: this.$t("미수"),
                    customizeText: function ({ value }) {
                      return `${self._formatNumber(value, 0)}`;
                    },
                  },
                ],
              },
            ],
          },
        ];
      } else if (this.lstType == "9M") {
        head1 = [
          { dataField: "CONSIGNOR_ID", caption: this.$t('consignor_id') },
          { dataField: "CONSIGNOR_NAME", caption: this.$t("consignor_name") },
          { dataField: "BIZ_PLACE", caption: this.$t("biz_place") },
          {
            caption: this.$t("opening"),
            alignment: "center",
            columns: [
              {
                caption: this.$t("ar_begin"),
                alignment: "center",
                columns: [
                  {
                    dataField: "OPENING",
                    caption: this.$t("이월"),
                    customizeText: function ({ value }) {
                      return `${self._formatNumber(value, 0)}`;
                    },
                  },
                ],
              },
            ],
          },
          {
            caption: this.$t("SUM"),
            alignment: "center",
            columns: [
              {
                caption: this.$t("ar"),
                alignment: "center",
                columns: [
                  {
                    dataField: "SUM_AR",
                    caption: this.$t("매출"),
                    customizeText: function ({ value }) {
                      return `${self._formatNumber(value, 0)}`;
                    },
                  },
                ],
              },
              {
                caption: this.$t("collection"),
                alignment: "center",
                columns: [
                  {
                    dataField: "SUM_COLLECTION",
                    caption: this.$t("입금"),
                    customizeText: function ({ value }) {
                      return `${self._formatNumber(value, 0)}`;
                    },
                  },
                ],
              },
              {
                caption: this.$t("ar_ending"),
                alignment: "center",
                columns: [
                  {
                    dataField: "SUM_AR_ENDING",
                    caption: this.$t("미수"),
                    customizeText: function ({ value }) {
                      return `${self._formatNumber(value, 0)}`;
                    },
                  },
                ],
              },
            ],
          },
          {
            caption: this.$t(this.onCheckMonth(mm, yy, 8)),
            alignment: "center",
            columns: [
              {
                caption: this.$t("ar"),
                alignment: "center",
                columns: [
                  {
                    dataField: "M1_AR",
                    caption: this.$t("매출"),
                    customizeText: function ({ value }) {
                      return `${self._formatNumber(value, 0)}`;
                    },
                  },
                ],
              },
              {
                caption: this.$t("collection"),
                alignment: "center",
                columns: [
                  {
                    dataField: "M1_COLLECTION",
                    caption: this.$t("입금"),
                    customizeText: function ({ value }) {
                      return `${self._formatNumber(value, 0)}`;
                    },
                  },
                ],
              },
              {
                caption: this.$t("ar_ending"),
                alignment: "center",
                columns: [
                  {
                    dataField: "M1_AR_ENDING",
                    caption: this.$t("미수"),
                    customizeText: function ({ value }) {
                      return `${self._formatNumber(value, 0)}`;
                    },
                  },
                ],
              },
            ],
          },
          {
            caption: this.$t(this.onCheckMonth(mm, yy, 7)),
            alignment: "center",
            columns: [
              {
                caption: this.$t("ar"),
                alignment: "center",
                columns: [{ dataField: "M2_AR", caption: this.$t("매출") }],
              },
              {
                caption: this.$t("collection"),
                alignment: "center",
                columns: [
                  {
                    dataField: "M2_COLLECTION",
                    caption: this.$t("입금"),
                    customizeText: function ({ value }) {
                      return `${self._formatNumber(value, 0)}`;
                    },
                  },
                ],
              },
              {
                caption: this.$t("ar_ending"),
                alignment: "center",
                columns: [
                  {
                    dataField: "M2_AR_ENDING",
                    caption: this.$t("미수"),
                    customizeText: function ({ value }) {
                      return `${self._formatNumber(value, 0)}`;
                    },
                  },
                ],
              },
            ],
          },
          {
            caption: this.$t(this.onCheckMonth(mm, yy, 6)),
            alignment: "center",
            columns: [
              {
                caption: this.$t("ar"),
                alignment: "center",
                columns: [
                  {
                    dataField: "M3_AR",
                    caption: this.$t("매출"),
                    customizeText: function ({ value }) {
                      return `${self._formatNumber(value, 0)}`;
                    },
                  },
                ],
              },
              {
                caption: this.$t("collection"),
                alignment: "center",
                columns: [
                  {
                    dataField: "M3_COLLECTION",
                    caption: this.$t("입금"),
                    customizeText: function ({ value }) {
                      return `${self._formatNumber(value, 0)}`;
                    },
                  },
                ],
              },
              {
                caption: this.$t("ar_ending"),
                alignment: "center",
                columns: [
                  {
                    dataField: "M3_AR_ENDING",
                    caption: this.$t("미수"),
                    customizeText: function ({ value }) {
                      return `${self._formatNumber(value, 0)}`;
                    },
                  },
                ],
              },
            ],
          },
          {
            caption: this.$t(this.onCheckMonth(mm, yy, 5)),
            alignment: "center",
            columns: [
              {
                caption: this.$t("ar"),
                alignment: "center",
                columns: [
                  {
                    dataField: "M4_AR",
                    caption: this.$t("매출"),
                    customizeText: function ({ value }) {
                      return `${self._formatNumber(value, 0)}`;
                    },
                  },
                ],
              },
              {
                caption: this.$t("collection"),
                alignment: "center",
                columns: [
                  {
                    dataField: "M4_COLLECTION",
                    caption: this.$t("입금"),
                    customizeText: function ({ value }) {
                      return `${self._formatNumber(value, 0)}`;
                    },
                  },
                ],
              },
              {
                caption: this.$t("ar_ending"),
                alignment: "center",
                columns: [
                  {
                    dataField: "M4_AR_ENDING",
                    caption: this.$t("미수"),
                    customizeText: function ({ value }) {
                      return `${self._formatNumber(value, 0)}`;
                    },
                  },
                ],
              },
            ],
          },
          {
            caption: this.$t(this.onCheckMonth(mm, yy, 4)),
            alignment: "center",
            columns: [
              {
                caption: this.$t("ar"),
                alignment: "center",
                columns: [
                  {
                    dataField: "M5_AR",
                    caption: this.$t("매출"),
                    customizeText: function ({ value }) {
                      return `${self._formatNumber(value, 0)}`;
                    },
                  },
                ],
              },
              {
                caption: this.$t("collection"),
                alignment: "center",
                columns: [
                  {
                    dataField: "M5_COLLECTION",
                    caption: this.$t("입금"),
                    customizeText: function ({ value }) {
                      return `${self._formatNumber(value, 0)}`;
                    },
                  },
                ],
              },
              {
                caption: this.$t("ar_ending"),
                alignment: "center",
                columns: [
                  {
                    dataField: "M5_AR_ENDING",
                    caption: this.$t("미수"),
                    customizeText: function ({ value }) {
                      return `${self._formatNumber(value, 0)}`;
                    },
                  },
                ],
              },
            ],
          },
          {
            caption: this.$t(this.onCheckMonth(mm, yy, 3)),
            alignment: "center",
            columns: [
              {
                caption: this.$t("ar"),
                alignment: "center",
                columns: [
                  {
                    dataField: "M6_AR",
                    caption: this.$t("매출"),
                    customizeText: function ({ value }) {
                      return `${self._formatNumber(value, 0)}`;
                    },
                  },
                ],
              },
              {
                caption: this.$t("collection"),
                alignment: "center",
                columns: [
                  {
                    dataField: "M6_COLLECTION",
                    caption: this.$t("입금"),
                    customizeText: function ({ value }) {
                      return `${self._formatNumber(value, 0)}`;
                    },
                  },
                ],
              },
              {
                caption: this.$t("ar_ending"),
                alignment: "center",
                columns: [
                  {
                    dataField: "M6_AR_ENDING",
                    caption: this.$t("미수"),
                    customizeText: function ({ value }) {
                      return `${self._formatNumber(value, 0)}`;
                    },
                  },
                ],
              },
            ],
          },
          {
            caption: this.$t(this.onCheckMonth(mm, yy, 2)),
            alignment: "center",
            columns: [
              {
                caption: this.$t("ar"),
                alignment: "center",
                columns: [
                  {
                    dataField: "M7_AR",
                    caption: this.$t("매출"),
                    customizeText: function ({ value }) {
                      return `${self._formatNumber(value, 0)}`;
                    },
                  },
                ],
              },
              {
                caption: this.$t("collection"),
                alignment: "center",
                columns: [
                  {
                    dataField: "M7_COLLECTION",
                    caption: this.$t("입금"),
                    customizeText: function ({ value }) {
                      return `${self._formatNumber(value, 0)}`;
                    },
                  },
                ],
              },
              {
                caption: this.$t("ar_ending"),
                alignment: "center",
                columns: [
                  {
                    dataField: "M7_AR_ENDING",
                    caption: this.$t("미수"),
                    customizeText: function ({ value }) {
                      return `${self._formatNumber(value, 0)}`;
                    },
                  },
                ],
              },
            ],
          },
          {
            caption: this.$t(this.onCheckMonth(mm, yy, 1)),
            alignment: "center",
            columns: [
              {
                caption: this.$t("ar"),
                alignment: "center",
                columns: [
                  {
                    dataField: "M8_AR",
                    caption: this.$t("매출"),
                    customizeText: function ({ value }) {
                      return `${self._formatNumber(value, 0)}`;
                    },
                  },
                ],
              },
              {
                caption: this.$t("collection"),
                alignment: "center",
                columns: [
                  {
                    dataField: "M8_COLLECTION",
                    caption: this.$t("입금"),
                    customizeText: function ({ value }) {
                      return `${self._formatNumber(value, 0)}`;
                    },
                  },
                ],
              },
              {
                caption: this.$t("ar_ending"),
                alignment: "center",
                columns: [
                  {
                    dataField: "M8_AR_ENDING",
                    caption: this.$t("미수"),
                    customizeText: function ({ value }) {
                      return `${self._formatNumber(value, 0)}`;
                    },
                  },
                ],
              },
            ],
          },
          {
            caption: this.$t(this.onCheckMonth(mm, yy, 0)),
            alignment: "center",
            columns: [
              {
                caption: this.$t("ar"),
                alignment: "center",
                columns: [
                  {
                    dataField: "M9_AR",
                    caption: this.$t("매출"),
                    customizeText: function ({ value }) {
                      return `${self._formatNumber(value, 0)}`;
                    },
                  },
                ],
              },
              {
                caption: this.$t("collection"),
                alignment: "center",
                columns: [
                  {
                    dataField: "M9_COLLECTION",
                    caption: this.$t("입금"),
                    customizeText: function ({ value }) {
                      return `${self._formatNumber(value, 0)}`;
                    },
                  },
                ],
              },
              {
                caption: this.$t("ar_ending"),
                alignment: "center",
                columns: [
                  {
                    dataField: "M9_AR_ENDING",
                    caption: this.$t("미수"),
                    customizeText: function ({ value }) {
                      return `${self._formatNumber(value, 0)}`;
                    },
                  },
                ],
              },
            ],
          },
        ];
      } else {
        head1 = [
          { dataField: "CONSIGNOR_ID", caption: this.$t('consignor_id') },
          { dataField: "CONSIGNOR_NAME", caption: this.$t("consignor_name") },
          { dataField: "BIZ_PLACE", caption: this.$t("biz_place") },
          {
            caption: this.$t("opening"),
            alignment: "center",
            columns: [
              {
                caption: this.$t("ar_begin"),
                alignment: "center",
                columns: [
                  {
                    dataField: "OPENING",
                    caption: this.$t("이월"),
                    customizeText: function ({ value }) {
                      return `${self._formatNumber(value, 0)}`;
                    },
                  },
                ],
              },
            ],
          },
          {
            caption: this.$t("SUM"),
            alignment: "center",
            columns: [
              {
                caption: this.$t("ar"),
                alignment: "center",
                columns: [
                  {
                    dataField: "SUM_AR",
                    caption: this.$t("매출"),
                    customizeText: function ({ value }) {
                      return `${self._formatNumber(value, 0)}`;
                    },
                  },
                ],
              },
              {
                caption: this.$t("collection"),
                alignment: "center",
                columns: [
                  {
                    dataField: "SUM_COLLECTION",
                    caption: this.$t("입금"),
                    customizeText: function ({ value }) {
                      return `${self._formatNumber(value, 0)}`;
                    },
                  },
                ],
              },
              {
                caption: this.$t("ar_ending"),
                alignment: "center",
                columns: [
                  {
                    dataField: "SUM_AR_ENDING",
                    caption: this.$t("미수"),
                    customizeText: function ({ value }) {
                      return `${self._formatNumber(value, 0)}`;
                    },
                  },
                ],
              },
            ],
          },
          {
            caption: this.$t(this.onCheckMonth(mm, yy, 11)),
            alignment: "center",
            columns: [
              {
                caption: this.$t("ar"),
                alignment: "center",
                columns: [
                  {
                    dataField: "M1_AR",
                    caption: this.$t("매출"),
                    customizeText: function ({ value }) {
                      return `${self._formatNumber(value, 0)}`;
                    },
                  },
                ],
              },
              {
                caption: this.$t("collection"),
                alignment: "center",
                columns: [
                  {
                    dataField: "M1_COLLECTION",
                    caption: this.$t("입금"),
                    customizeText: function ({ value }) {
                      return `${self._formatNumber(value, 0)}`;
                    },
                  },
                ],
              },
              {
                caption: this.$t("ar_ending"),
                alignment: "center",
                columns: [
                  {
                    dataField: "M1_AR_ENDING",
                    caption: this.$t("미수"),
                    customizeText: function ({ value }) {
                      return `${self._formatNumber(value, 0)}`;
                    },
                  },
                ],
              },
            ],
          },
          {
            caption: this.$t(this.onCheckMonth(mm, yy, 10)),
            alignment: "center",
            columns: [
              {
                caption: this.$t("ar"),
                alignment: "center",
                columns: [
                  {
                    dataField: "M2_AR",
                    caption: this.$t("매출"),
                    customizeText: function ({ value }) {
                      return `${self._formatNumber(value, 0)}`;
                    },
                  },
                ],
              },
              {
                caption: this.$t("collection"),
                alignment: "center",
                columns: [
                  {
                    dataField: "M2_COLLECTION",
                    caption: this.$t("입금"),
                    customizeText: function ({ value }) {
                      return `${self._formatNumber(value, 0)}`;
                    },
                  },
                ],
              },
              {
                caption: this.$t("ar_ending"),
                alignment: "center",
                columns: [
                  {
                    dataField: "M2_AR_ENDING",
                    caption: this.$t("미수"),
                    customizeText: function ({ value }) {
                      return `${self._formatNumber(value, 0)}`;
                    },
                  },
                ],
              },
            ],
          },
          {
            caption: this.$t(this.onCheckMonth(mm, yy, 9)),
            alignment: "center",
            columns: [
              {
                caption: this.$t("ar"),
                alignment: "center",
                columns: [
                  {
                    dataField: "M3_AR",
                    caption: this.$t("매출"),
                    customizeText: function ({ value }) {
                      return `${self._formatNumber(value, 0)}`;
                    },
                  },
                ],
              },
              {
                caption: this.$t("collection"),
                alignment: "center",
                columns: [
                  {
                    dataField: "M3_COLLECTION",
                    caption: this.$t("입금"),
                    customizeText: function ({ value }) {
                      return `${self._formatNumber(value, 0)}`;
                    },
                  },
                ],
              },
              {
                caption: this.$t("ar_ending"),
                alignment: "center",
                columns: [
                  {
                    dataField: "M3_AR_ENDING",
                    caption: this.$t("미수"),
                    customizeText: function ({ value }) {
                      return `${self._formatNumber(value, 0)}`;
                    },
                  },
                ],
              },
            ],
          },
          {
            caption: this.$t(this.onCheckMonth(mm, yy, 8)),
            alignment: "center",
            columns: [
              {
                caption: this.$t("ar"),
                alignment: "center",
                columns: [{ dataField: "M4_AR", caption: this.$t("매출") }],
              },
              {
                caption: this.$t("collection"),
                alignment: "center",
                columns: [
                  {
                    dataField: "M4_COLLECTION",
                    caption: this.$t("입금"),
                    customizeText: function ({ value }) {
                      return `${self._formatNumber(value, 0)}`;
                    },
                  },
                ],
              },
              {
                caption: this.$t("ar_ending"),
                alignment: "center",
                columns: [
                  {
                    dataField: "M4_AR_ENDING",
                    caption: this.$t("미수"),
                    customizeText: function ({ value }) {
                      return `${self._formatNumber(value, 0)}`;
                    },
                  },
                ],
              },
            ],
          },
          {
            caption: this.$t(this.onCheckMonth(mm, yy, 7)),
            alignment: "center",
            columns: [
              {
                caption: this.$t("ar"),
                alignment: "center",
                columns: [
                  {
                    dataField: "M5_AR",
                    caption: this.$t("매출"),
                    customizeText: function ({ value }) {
                      return `${self._formatNumber(value, 0)}`;
                    },
                  },
                ],
              },
              {
                caption: this.$t("collection"),
                alignment: "center",
                columns: [
                  {
                    dataField: "M5_COLLECTION",
                    caption: this.$t("입금"),
                    customizeText: function ({ value }) {
                      return `${self._formatNumber(value, 0)}`;
                    },
                  },
                ],
              },
              {
                caption: this.$t("ar_ending"),
                alignment: "center",
                columns: [
                  {
                    dataField: "M5_AR_ENDING",
                    caption: this.$t("미수"),
                    customizeText: function ({ value }) {
                      return `${self._formatNumber(value, 0)}`;
                    },
                  },
                ],
              },
            ],
          },
          {
            caption: this.$t(this.onCheckMonth(mm, yy, 6)),
            alignment: "center",
            columns: [
              {
                caption: this.$t("ar"),
                alignment: "center",
                columns: [
                  {
                    dataField: "M6_AR",
                    caption: this.$t("매출"),
                    customizeText: function ({ value }) {
                      return `${self._formatNumber(value, 0)}`;
                    },
                  },
                ],
              },
              {
                caption: this.$t("collection"),
                alignment: "center",
                columns: [
                  {
                    dataField: "M6_COLLECTION",
                    caption: this.$t("입금"),
                    customizeText: function ({ value }) {
                      return `${self._formatNumber(value, 0)}`;
                    },
                  },
                ],
              },
              {
                caption: this.$t("ar_ending"),
                alignment: "center",
                columns: [
                  {
                    dataField: "M6_AR_ENDING",
                    caption: this.$t("미수"),
                    customizeText: function ({ value }) {
                      return `${self._formatNumber(value, 0)}`;
                    },
                  },
                ],
              },
            ],
          },
          {
            caption: this.$t(this.onCheckMonth(mm, yy, 5)),
            alignment: "center",
            columns: [
              {
                caption: this.$t("ar"),
                alignment: "center",
                columns: [
                  {
                    dataField: "M7_AR",
                    caption: this.$t("매출"),
                    customizeText: function ({ value }) {
                      return `${self._formatNumber(value, 0)}`;
                    },
                  },
                ],
              },
              {
                caption: this.$t("collection"),
                alignment: "center",
                columns: [
                  {
                    dataField: "M7_COLLECTION",
                    caption: this.$t("입금"),
                    customizeText: function ({ value }) {
                      return `${self._formatNumber(value, 0)}`;
                    },
                  },
                ],
              },
              {
                caption: this.$t("ar_ending"),
                alignment: "center",
                columns: [
                  {
                    dataField: "M7_AR_ENDING",
                    caption: this.$t("미수"),
                    customizeText: function ({ value }) {
                      return `${self._formatNumber(value, 0)}`;
                    },
                  },
                ],
              },
            ],
          },
          {
            caption: this.$t(this.onCheckMonth(mm, yy, 4)),
            alignment: "center",
            columns: [
              {
                caption: this.$t("ar"),
                alignment: "center",
                columns: [
                  {
                    dataField: "M8_AR",
                    caption: this.$t("매출"),
                    customizeText: function ({ value }) {
                      return `${self._formatNumber(value, 0)}`;
                    },
                  },
                ],
              },
              {
                caption: this.$t("collection"),
                alignment: "center",
                columns: [
                  {
                    dataField: "M8_COLLECTION",
                    caption: this.$t("입금"),
                    customizeText: function ({ value }) {
                      return `${self._formatNumber(value, 0)}`;
                    },
                  },
                ],
              },
              {
                caption: this.$t("ar_ending"),
                alignment: "center",
                columns: [
                  {
                    dataField: "M8_AR_ENDING",
                    caption: this.$t("미수"),
                    customizeText: function ({ value }) {
                      return `${self._formatNumber(value, 0)}`;
                    },
                  },
                ],
              },
            ],
          },
          {
            caption: this.$t(this.onCheckMonth(mm, yy, 3)),
            alignment: "center",
            columns: [
              {
                caption: this.$t("ar"),
                alignment: "center",
                columns: [
                  {
                    dataField: "M9_AR",
                    caption: this.$t("매출"),
                    customizeText: function ({ value }) {
                      return `${self._formatNumber(value, 0)}`;
                    },
                  },
                ],
              },
              {
                caption: this.$t("collection"),
                alignment: "center",
                columns: [
                  {
                    dataField: "M9_COLLECTION",
                    caption: this.$t("입금"),
                    customizeText: function ({ value }) {
                      return `${self._formatNumber(value, 0)}`;
                    },
                  },
                ],
              },
              {
                caption: this.$t("ar_ending"),
                alignment: "center",
                columns: [
                  {
                    dataField: "M9_AR_ENDING",
                    caption: this.$t("미수"),
                    customizeText: function ({ value }) {
                      return `${self._formatNumber(value, 0)}`;
                    },
                  },
                ],
              },
            ],
          },
          {
            caption: this.$t(this.onCheckMonth(mm, yy, 2)),
            alignment: "center",
            columns: [
              {
                caption: this.$t("ar"),
                alignment: "center",
                columns: [
                  {
                    dataField: "M10_AR",
                    caption: this.$t("매출"),
                    customizeText: function ({ value }) {
                      return `${self._formatNumber(value, 0)}`;
                    },
                  },
                ],
              },
              {
                caption: this.$t("collection"),
                alignment: "center",
                columns: [
                  {
                    dataField: "M10_COLLECTION",
                    caption: this.$t("입금"),
                    customizeText: function ({ value }) {
                      return `${self._formatNumber(value, 0)}`;
                    },
                  },
                ],
              },
              {
                caption: this.$t("ar_ending"),
                alignment: "center",
                columns: [
                  {
                    dataField: "M10_AR_ENDING",
                    caption: this.$t("미수"),
                    customizeText: function ({ value }) {
                      return `${self._formatNumber(value, 0)}`;
                    },
                  },
                ],
              },
            ],
          },
          {
            caption: this.$t(this.onCheckMonth(mm, yy, 1)),
            alignment: "center",
            columns: [
              {
                caption: this.$t("ar"),
                alignment: "center",
                columns: [
                  {
                    dataField: "M11_AR",
                    caption: this.$t("매출"),
                    customizeText: function ({ value }) {
                      return `${self._formatNumber(value, 0)}`;
                    },
                  },
                ],
              },
              {
                caption: this.$t("collection"),
                alignment: "center",
                columns: [
                  {
                    dataField: "M11_COLLECTION",
                    caption: this.$t("입금"),
                    customizeText: function ({ value }) {
                      return `${self._formatNumber(value, 0)}`;
                    },
                  },
                ],
              },
              {
                caption: this.$t("ar_ending"),
                alignment: "center",
                columns: [
                  {
                    dataField: "M11_AR_ENDING",
                    caption: this.$t("미수"),
                    customizeText: function ({ value }) {
                      return `${self._formatNumber(value, 0)}`;
                    },
                  },
                ],
              },
            ],
          },
          {
            caption: this.$t(this.onCheckMonth(mm, yy, 0)),
            alignment: "center",
            columns: [
              {
                caption: this.$t("ar"),
                alignment: "center",
                columns: [
                  {
                    dataField: "M12_AR",
                    caption: this.$t("매출"),
                    customizeText: function ({ value }) {
                      return `${self._formatNumber(value, 0)}`;
                    },
                  },
                ],
              },
              {
                caption: this.$t("collection"),
                alignment: "center",
                columns: [
                  {
                    dataField: "M12_COLLECTION",
                    caption: this.$t("입금"),
                    customizeText: function ({ value }) {
                      return `${self._formatNumber(value, 0)}`;
                    },
                  },
                ],
              },
              {
                caption: this.$t("ar_ending"),
                alignment: "center",
                columns: [
                  {
                    dataField: "M12_AR_ENDING",
                    caption: this.$t("미수"),
                    customizeText: function ({ value }) {
                      return `${self._formatNumber(value, 0)}`;
                    },
                  },
                ],
              },
            ],
          },
        ];
      }

      return head1;
    },
  },

  /*--------------- watch ------------------------------*/

  watch: {
    selectedCompany(value) {
      if (value && this.isProcess == false) {
        this.isProcess = true;
        this.onSearch();
      }
    },
  },
  /*--------------- mounted ------------------------------*/

  mounted() {},

  /*---------------------- methods -------------------------*/
  methods: {
    /*-------Get company list   ---------------*/
    async getCompanyList() {
      this.companyList = await this._getCompany();
      this.selectedCompany = this.companyList[0].PK;
      const dso_bizplace_list = {
        type: "list",
        selpro: "SYS_SEL_BIZ_PLACE_V2",
        para: [this.selectedCompany, this.user.PK],
      };
      this.bizPlaceList = await this._dsoCall(
        dso_bizplace_list,
        "select",
        false
      );
      if (this.bizPlaceList.length > 0) {
        this.lstBizPlace = this.bizPlaceList[0].PK;
      }

      const parentCodes = ["ACAB0110"];
      const results = await this._getCommonCode2(
        parentCodes,
        this.user.TCO_COMPANY_PK
      );
      if (results.length) {
        this.currencyList = results[0]; //ACAB0110
        this.lstCurrency = "VND";
      }
      this.lstType = "3M";
      this.lstAmountType = "BOOK";
    },
    async getCommonInit() {
      this.isProcessing = true;
      this.$axios
        .$post("dso/callproc", {
          proc: "ac_sel_6060010_acnt_code_ar",
          para: [this.user.TCO_COMPANY_PK, 'DO'],
        })
        .then((res) => {
          if (res.data) {
            const value = res.data[0];
            this.txtAccountCode = value.ACCOUNT_CD;
            this.txtAccountName = value.ACCOUNT_CD + ' - ' + value.ACCOUNT_NM;
            this.txtAccountPK = value.ACCOUNT_PK;
          } else {
            this.actionType = "i";
            this.clearInput();
          }
        })
        .catch((e) => {
          this.showNotification(
            "danger",
            this.$t("error_occurs"),
            e.message
          );
        })
        .then(() => {
          this.isProcessing = false;
        });
    },
    /*-------Search ---------------*/
    async onSearch() {
      this.$refs.grdHeader.loadData();
    },
    /*-------openPartnerDialog ---------------*/
    openPartnerDialog() {
      this.$refs.partnerDialog.dialogIsShow = true;
    },
    /*-------openAccountDialog ---------------*/
    openAccountDialog() {
      this.$refs.accountDialog.dialogIsShow = true;
    },
   mappingPartner(item) {
      this.txtPartnerID = item.PARTNER_ID;
      this.txtPartnerName = item.PARTNER_ID + ' - '  + item.PARTNER_NAME;
      this.txtPartnerPK = item.PK;
    },
    /*-------mappingPartner ---------------*/
    mappingAccount(item) {
      this.txtAccountCode = item.AC_CD;
      this.txtAccountName = item.AC_CD + ' - ' + item.AC_NM;
      this.txtAccountPK = item.PK;
    },
    /*-------summaryFooter ---------------*/
    summaryFooter({ value }) {
      return `${parseFloat(value)
        .toFixed(0)
        .replace(/\B(?<!\.\d*)(?=(\d{3})+(?!\d))/g, ",")}`;
    },
    /*-------onExportExcel ---------------*/
    async onExportExcel() {
      try {
        const data_seach = [
          this.selectedCompany,
          this.Month_fr,
          this.Month_to,
          this.txtPartnerID,
          this.txtPartnerPK,
        ];
        this.processingDialog = true;
        const res = await this.$axios.$get("/report/rpt6060066/report1", {
          responseType: "blob",
          params: {
            proc: "ac_sel_6060066_1",
            para: data_seach,
          },
        });
        //console.log(res);
        if (res) {
          this.processingDialog = false;
          this.showNotification(
            "success",
            this.$t("export_report_successful"),
            "",
            4000
          );
          /*let blob = new Blob([res], {
            type:
              "application/vnd.openxmlformats-officedocument.spreadsheetml.sheet"
          });*/
          //let url = window.URL.createObjectURL(blob);
          //console.log(url)
          //window.open(url);
          var file_name =
            "ac_rpt_6060066_1" + "_" + this.user.USER_ID + ".xlsx";
          this._ExcelSaveAs(res, file_name);
        } else {
          this.processingDialog = false;
          this.showNotification(
            "danger",
            this.$t("fail_to_export_report"),
            "",
            4000
          );
        }
      } catch (e) {
        this.processingDialog = false;
        this.showNotification("danger", e.message, "", 4000);
      }
    },
    /*-------onSelectionChanged ---------------*/

    onSelectionChanged({ selectedRowKeys }) {
      this.selectList = selectedRowKeys;
    },
    /*-------valueChanged ---------------*/

    valueChanged(e, colName, rowIndex) {
      const newValue = e.value ? "Y" : "N";
      this.changeValue(newValue, colName, rowIndex, true);
    },

    /*-------changeValue ---------------*/
    changeValue(value, key, idx, isModified) {
      this.dataList.map((item, index) => {
        if (index === idx) {
          this.$set(item, key, value);
          if (isModified && item.PK && item._rowstatus != "i") {
            item._rowstatus = "u";
          }
        }
      });
    },

    //===========================================================================================================
    //===========================================================================================================
    //check change data
    /* onCellChanging(data)
       {
         this.beforeDataUpdate =  JSON.parse(JSON.stringify(data.oldData));
       }, */

    onCellChanged(data) {
      let afterUpdateData = data.data;
      let bCheck =
        JSON.stringify(this.beforeDataUpdate) ===
        JSON.stringify(afterUpdateData); // check change data

      if (!bCheck) {
        for (let i = 0; i < this.dataList.length; i++) {
          if (data.data.PK === this.dataList[i].PK && data.data.PK > 0) {
            this.dataList[i]._rowstatus = "u";
            break;
          }
        }
      }

      this.beforeDataUpdate = [];
    },
    onCheckMonth(month, year, value) {
      var d = new Date();
      var yy = Number(year); //   d.getFullYear();
      var mm = Number(month); //d.getMonth();

      var result;
      var monthMax = 12;
      var count = Number(mm) - value;
      if (count < 0) {
        for (let i = 0; i < Math.abs(count); i++) {
          monthMax--;
        }
        result = this.addZero(monthMax, 2) + "-" + (yy - 1);
      } else if (count == 0) {
        result = monthMax + "-" + (yy - 1);
      } else {
        result = this.addZero(mm - value, 2) + "-" + yy;
      }
      return result;
    },
    addZero(x, n) {
      while (x.toString().length < n) {
        x = "0" + x;
      }
      return x;
    },

    //===========================================================================================================
    //===========================================================================================================
  },
};
</script>
