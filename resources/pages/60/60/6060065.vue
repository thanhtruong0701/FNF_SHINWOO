<template>
<v-container fluid class="px-0 pt-0">
    <v-row>
        <v-col cols="12">
            <v-card>
                <v-container fluid>
                <v-row dense>
                        <v-col cols="12" class="py-2">
                            <div class="d-flex justify-end">
                                <BaseButton icon_type="search" :btn_text="$t('search')" @onclick="onSearch" />
                                <BaseButton icon_type="confirm" :btn_text="$t('on_make_ar')" @onclick="OnMakeAR" />
                                <BaseButton icon_type="cancel" :btn_text="$t('canel_ar')" @onclick="OnCancelAR" />
                            </div>
                        </v-col>
                    </v-row>
                    <v-row dense>
                        <v-col cols="2" class="py-2">
                            <v-select dense outlined hide-details item-value="PK" item-text="TEXT" :label="$t('company')" :items="companyList" v-model="selectedCompany" @change="OnChangeCompany" class="white">
                            </v-select>
                        </v-col>
                        <v-col cols="2" class="py-2">
                            <v-select dense outlined hide-details :rules="validationRule.require" item-value="PK" item-text="TEXT" :label="$t('biz_place')" :items="bizPlaceList" v-model="lstBizPlace"></v-select>
                        </v-col>
                        <v-col cols="1" class="py-2">
                            <datePicker outlined :label="$t('month')" :type="'month'" @returnValue="month = $event"></datePicker>
                        </v-col>
                        <v-col cols="2" class="py-2">
                            <v-row justify="space-between" no-gutters>
                                <v-col md="6">
                                    <datePicker outlined :inputValue="fromDate" :label="$t('fromdate')" :defaultType="'startOfMonth'" @returnValue="fromDate = $event"></datePicker>
                                </v-col>
                                <v-col md="6" class="pl-2">
                                    <datePicker outlined :inputValue="toDate" :label="$t('to_date')" :defaultType="'endOfMonth'" @returnValue="toDate = $event"></datePicker>
                                </v-col>
                            </v-row>
                        </v-col> 
                        <v-col cols="2" class="py-2">
                            <v-select dense outlined cache-items hide-details item-value="CODE" item-text="NAME" :label="$t('slip_status')" :items="slipStatusList" v-model="lstSlipStatus"></v-select>
                        </v-col>
                        <v-col cols="2" class="py-2">
                            <BaseInput outlined :label="$t('voucher_no')" v-model="txtVoucherNo"/> 
                            <!-- <v-text-field clearable dense outlined hide-details :label="$t('voucher_no')" v-model="txtVoucherNo"></v-text-field> -->
                        </v-col>
                    </v-row>
                    <v-row dense outlined>
                        <v-col cols="2" class="py-2">
                            <v-text-field clearable dense outlined hide-details :label="$t('inv_no')" v-model="txtInvNo"></v-text-field>
                        </v-col>
                        <v-col cols="1" class="py-2">
                            <v-text-field clearable dense outlined hide-details :label="$t('seq')" v-model="txtSeq"></v-text-field>
                        </v-col>
                        <v-col cols="1" class="tab-swiper vux-center">
                            <i style="color: red">{{ $t("rows") }} : {{ this.itemsCount }}
                            </i>
                        </v-col>
                        <v-col cols="2" class="py-2">
                            <v-select dense outlined cache-items hide-details item-value="CODE" item-text="NAME" :label="$t('slip_type')" :items="slipTypeList" v-model="lstSlipType"></v-select>
                        </v-col>
                        <v-col cols="1" class="py-2">
                            <v-select dense outlined cache-items hide-details item-value="CODE" item-text="NAME" :label="$t('type')" :items="typeList" v-model="lstType"></v-select>
                        </v-col>
                        <v-col cols="4" class="py-2">
                          <BaseInput outlined :label="$t('partner_id')" :placeholder="$t('doubleclick_to_get_data')" v-model="txtPartnerName" @dblClick="openPartnerDialog"> 
                            <template v-slot:append>
                              <v-tooltip bottom>
                                  <template v-slot:activator="{ on }">
                                  <v-icon v-on="on" :color="currentTheme" @click="openPartnerDialog">mdi-window-restore</v-icon>
                                  </template>
                                  <span>{{ $t('show_partner') }}</span>
                              </v-tooltip>
                              <v-tooltip bottom>
                                  <template v-slot:activator="{ on }">
                                  <v-icon v-on="on" :color="currentTheme" @click="onClearPartner">mdi-eraser</v-icon>
                                  </template>
                                  <span>{{ $t('reset') }}</span>
                              </v-tooltip>
                            </template>
                          </BaseInput>
                            <!-- <v-text-field dense outlined hide-details @dblclick="openPartnerDialog" :label="$t('partner_id')" v-model="txtPartnerName">
                                <template v-slot:append>
                                    <v-tooltip bottom>
                                        <template v-slot:activator="{ on }">
                                            <v-icon v-on="on" :color="currentTheme" @click="openPartnerDialog">mdi-window-restore</v-icon>
                                        </template>
                                        <span>{{ $t("show_account") }}</span>
                                    </v-tooltip>
                                    <v-tooltip bottom>
                                        <template v-slot:activator="{ on }">
                                            <v-icon v-on="on" :color="currentTheme" @click="
                                              (txtPartnerPK = ''),
                                                (txtPartnerID = ''),
                                                (txtPartnerName = '')
                                            ">mdi-eraser</v-icon>
                                        </template>
                                        <span>{{ $t("reset") }}</span>
                                    </v-tooltip>
                                </template>
                            </v-text-field> -->
                        </v-col>
                    </v-row>
                    <v-row dense outlined>
                        <v-col cols="5" class="py-1">
                            <v-row dense outlined>
                                <v-col md="4" class="py-1">
                                  <BaseInput outlined :label="$t('net_amount')" v-model="txtTOT_NET_TR_AMT" number="0" />   
                                    <!-- <v-text-field clearable outlined dense hide-details :label="$t('net_amount')" v-model="txtTOT_NET_TR_AMT"></v-text-field> -->
                                </v-col>
                                <v-col md="4" cols="12" class="py-1">
                                  <BaseInput outlined :label="$t('book_amount')" v-model="txtTOT_NET_BK_AMT" number="0" />   
                                    <!-- <v-text-field clearable outlined dense hide-details :label="$t('book_amount')" v-model="txtTOT_NET_BK_AMT"></v-text-field> -->
                                </v-col>
                                <v-col md="4" cols="12" class="py-1">
                                  <BaseInput outlined :label="$t('vat_net')" v-model="txtTOT_VAT_TR_AMT" number="0" />   
                                    <!-- <v-text-field clearable outlined dense hide-details :label="$t('vat_net')" v-model="txtTOT_VAT_TR_AMT"></v-text-field> -->
                                </v-col>
                            </v-row>
                        </v-col>
                        <v-col cols="7" class="py-1">
                            <v-row dense outlined>
                                <v-col md="3" cols="12" class="py-1">
                                  <BaseInput outlined :label="$t('tr_amount_ar')" v-model="txtTOT_TR_AMT_AR" number="0" />   
                                    <!-- <v-text-field clearable outlined dense hide-details :label="$t('tr_amount_ar')" v-model="txtTOT_TR_AMT_AR"></v-text-field> -->
                                </v-col>
                                <v-col md="3" cols="12" class="py-1">
                                  <BaseInput outlined :label="$t('tr_vat_amount_ar')" v-model="txtTOT_VAT_AMT_AR" number="0" />   
                                    <!-- <v-text-field clearable outlined dense hide-details :label="$t('tr_vat_amount_ar')" v-model="txtTOT_VAT_AMT_AR"></v-text-field> -->
                                </v-col>
                                <v-col md="3" cols="12" class="py-1">
                                  <BaseInput outlined :label="$t('total_amount_ar')" v-model="txtTOT_AMT_AR" number="0" />   
                                    <!-- <v-text-field clearable outlined dense hide-details :label="$t('total_amount_ar')" v-model="txtTOT_AMT_AR"></v-text-field> -->
                                </v-col>
                                <v-col md="3" cols="12" class="py-1">
                                  <BaseInput outlined :label="$t('total_amount_gant_ar')" v-model="txtTOT_AMT_GANT_AR" number="0" />   
                                    <!-- <v-text-field clearable outlined dense hide-details :label="$t('total_amount_gant_ar')" v-model="txtTOT_AMT_GANT_AR"></v-text-field> -->
                                </v-col>
                            </v-row>
                        </v-col>
                    </v-row>
                </v-container>
            </v-card>
        </v-col>
    </v-row>
    <v-row align="center">
        <v-col cols="12">
            <v-card v-resize="onResize">
                <DataGridView ref="grdHeader" :header="getHeader" sel_procedure="AC_SEL_6060065_OTHER_NO_CACHE" :filter_paras="[
              this.selectedCompany,
              this.fromDate,
              this.toDate,
              this.lstSlipStatus,
              this.txtVoucherNo,
              this.txtInvNo,
              this.txtSeq,
              this.txtPartnerPK,
              this.txtPartnerName,
              this.lstBizPlace,
              this.lstType,
            ]" upd_procedure="" :update_paras="[]" select_mode="Multiple" :is_allow_paste="false" :max_height="limitHeight" @row-updated="onCellChanged" @setDataSource="onAfterLoadGrid" @onSelectionChanged="onGridSelectionChanged" @onCellPrepared="onCellPreparedgridContainer" />
            </v-card>
        </v-col>
    </v-row>
    <partner-dialog ref="partnerDialog" @callBackData="mappingPartner" :AcntType="true"></partner-dialog>
</v-container>
</template>

<script>
export default {
    layout: "default",
    middleware: "user",
    /*--------------- components ------------------------------*/
    components: {
        partnerDialog: () => import("@/components/dialog/PartnerDialog"),
        accountDialog: () => import("@/components/dialog/AccountDialog"),
        DateControl: () => import("@/components/control/DateControl"),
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
        slipStatusList: [],
        lstSlipStatus: "",
        txtVoucherNo: "",
        txtInvNo: "",
        txtSeq: "",
        txtCRCA_PK: "",
        slipTypeList: [],
        lstSlipType: "",
        fromDate: "",
        toDate: "",
        month: "",
        typeList: [],
        itemsCount: "",
        headerList: [],
        txtTOT_NET_TR_AMT: 0,
        txtTOT_NET_BK_AMT: 0,
        txtTOT_VAT_TR_AMT: 0,
        txtTOT_TR_AMT_AR: 0,
        txtTOT_VAT_AMT_AR: 0,
        txtTOT_AMT_AR: 0,
        txtTOT_AMT_GANT_AR: 0,
    }),

    /*--------------- created ------------------------------*/
    created() {
        this.selectedCompany = this.user.TCO_COMPANY_PK;
        this.getCompanyList();
    },

    /*--------------- computed ------------------------------*/

    computed: {
        user: function () {
            return this.$store.getters["auth/user"];
        },
        limitHeight() {
            return this.windowHeight - 400;
        },

        getHeader() {
            const self = this;
            let head1 = [];
            head1 = [{
                    dataField: "PARTNER_ID",
                    caption: this.$t("partner_id")
                },
                {
                    dataField: "PARTNER_NAME",
                    caption: this.$t("partner_name")
                },
                {
                    dataField: "VOUCHERNO",
                    caption: this.$t("voucher_no")
                },
                {
                    dataField: "SEQ",
                    caption: this.$t("seq")
                },
                {
                    dataField: "TR_DATE",
                    caption: this.$t("trans_date"),
                    dataType: "date",
                    cssClass: "cell-align-center",
                    format: this.curLang.DATE_FORMAT,
                },

                {
                    dataField: "TOT_NET_BK_AMT",
                    caption: this.$t("net_bk_amt"),
                    customizeText: function ({
                        value
                    }) {
                        return `${self._formatNumber(value, 0)}`;
                    },
                },
                {
                    dataField: "TOT_NET_TR_AMT",
                    caption: this.$t("net_tr_amt"),
                    customizeText: function ({
                        value
                    }) {
                        return `${self._formatNumber(value, 2)}`;
                    },
                },
                {
                    dataField: "TOT_VAT_TR_AMT",
                    caption: this.$t("tax_amt"),
                    customizeText: function ({
                        value
                    }) {
                        return `${self._formatNumber(value, 0)}`;
                    },
                },
                {
                    dataField: "INVOICE_NO_AR",
                    caption: this.$t("invoice_no_ar")
                },
                {
                    dataField: "INVOICE_TYPE",
                    caption: this.$t("invoice_type")
                },
                {
                    dataField: "EI_STATUS",
                    caption: this.$t("ei_status")
                },
                {
                    dataField: "TR_STATUS",
                    caption: this.$t("tr_status")
                },
                {
                    dataField: "VOUCHERNO_AR",
                    caption: this.$t("voucherno_ar")
                },
                {
                    dataField: "SEQ_AR",
                    caption: this.$t("seq_ar")
                },
                {
                    dataField: "TOT_NET_TR_AMT_AR",
                    caption: this.$t("tot_net_tr_amt_ar"),
                    customizeText: function ({
                        value
                    }) {
                        return `${self._formatNumber(value, 0)}`;
                    },
                },
                {
                    dataField: "TOT_VAT_TR_AMT_AR",
                    caption: this.$t("tot_vat_tr_amt_ar"),
                    customizeText: function ({
                        value
                    }) {
                        return `${self._formatNumber(value, 0)}`;
                    },
                },
                {
                    dataField: "TOTAL_AMT_AR",
                    caption: this.$t("total_amt_ar"),
                    customizeText: function ({
                        value
                    }) {
                        return `${self._formatNumber(value, 0)}`;
                    },
                },
                {
                    dataField: "TOTAL_AMT_AR",
                    caption: this.$t("total_amt_ar"),
                    customizeText: function ({
                        value
                    }) {
                        return `${self._formatNumber(value, 0)}`;
                    },
                },
                {
                    dataField: "GAP_AMT",
                    caption: this.$t("total_amt_gant_ar"),
                    customizeText: function ({
                        value
                    }) {
                        return `${self._formatNumber(value, 0)}`;
                    },
                },
            ];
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
        month(val) {
            if (val) {
                this.fromDate = val + "01";
                this.toDate = val + this._maxDateOfMonth(val);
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

            const dso_trans_slip = {
                type: "list",
                selpro: "LG_F_TRAN_SLIP_LST",
                para: ["LGIN0204", "O100"],
            };
            this.slipTypeList = await this._dsoCall(dso_trans_slip, "select", false);
            this.lstSlipType = this.slipTypeList[0].CODE;

            const dso_type_list = {
                type: "list",
                selpro: "AC_GET_TYPE_AR",
                para: [this.selectedCompany, "ACJS0130"],
            };
            this.typeList = await this._dsoCall(dso_type_list, "select", false);
            // this.typeList.unshift({
            //     CODE: "ALL",
            //     NAME: this.$t("select_all"),
            //   });
            this.lstType = this.typeList[0].CODE;

            const parentCodes = ["ACBG0010", "ACJS0130"];
            const results = await this._getCommonCode2(
                parentCodes,
                this.user.TCO_COMPANY_PK
            );

            if (results.length) {
                this.slipStatusList = results[0]; //ACBG0010
                this.slipStatusList.unshift({
                    CODE: "ALL",
                    NAME: this.$t("all", "common"),
                });
                this.lstSlipStatus = "ALL";
            }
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
            this.txtPartnerName = item.PARTNER_ID + " - " + item.PARTNER_NAME;
            this.txtPartnerPK = item.PK;
        },
        onClearPartner(){
            this.txtPartnerID = '';
            this.txtPartnerName = '';
            this.txtPartnerPK = '';
        },
        /*-------mappingPartner ---------------*/
        mappingAccount(item) {
            this.txtAccountCode = item.AC_CD;
            this.txtAccountName = item.AC_CD + " - " + item.AC_NM;
            this.txtAccountPK = item.PK;
        },
        /*-------summaryFooter ---------------*/
        summaryFooter({
            value
        }) {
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
        onGridSelectionChanged({
            selectedRowsData
        }) {
            this.selectList = selectedRowsData;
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

        onCellPreparedgridContainer(e) {
            if (e.rowType == "data") {
                if (
                    e.column.dataField == "PARTNER_ID" ||
                    e.column.dataField == "PARTNER_NAME" ||
                    e.column.dataField == "VOUCHERNO" ||
                    e.column.dataField == "SEQ" ||
                    e.column.dataField == "TR_DATE" ||
                    e.column.dataField == "TOT_NET_BK_AMT" ||
                    e.column.dataField == "TOT_NET_TR_AMT" ||
                    e.column.dataField == "TOT_VAT_TR_AMT"
                ) {
                    e.cellElement.style.backgroundColor = "#c6e0b4";
                } else if (e.column.dataField == "GAP_AMT") {
                    e.cellElement.style.backgroundColor = '#FFFFFF';
                    e.cellElement.style.color = "#FF0000"
                    e.cellElement.style.fontWeight = 'bold';
                } else {
                    e.cellElement.style.backgroundColor = "#E1F5FE";
                }
            }
        },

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

        async OnMakeAR() {
            if (confirm("Do you want to  Make AR?")) {
                this.txtCRCA_PK = "";
                if (this.selectList.length > 0) {
                    for (let i = 0; i < this.selectList.length; i++) {
                        this.txtCRCA_PK += this.selectList[i].PK + ",";
                    }

                    const dso = {
                        type: "process",
                        updpro: "AC_PRO_6060065_MAKE_AR",
                        para: [
                            this.txtCRCA_PK,
                            this.selectedCompany,
                            this.lstBizPlace,
                            this.lstType,
                        ],
                    };
                    const result = await this._dsoCall(dso, "process", false);
                    if (result.length > 0) {
                        this.showNotification(
                            "success",
                            this.$t("confirm_sucessfull"),
                            "",
                            5000
                        );
                    }
                } else {
                    this.showNotification(
                        "waring",
                        this.$t("alert", "common"),
                        this.$t("please_choose_a_node_first", "common")
                    );
                }
                this.onSearch();
            }
        },
        async OnCancelAR() {
            if (confirm("do_you_want_to_cancel_make_ar")) {
                this.txtCRCA_PK = "";

                if (this.selectList.length > 0) {
                    for (let i = 0; i < this.selectList.length; i++) {
                        this.txtCRCA_PK += this.selectList[i].PK + ",";
                    }

                    const dso = {
                        type: "process",
                        updpro: "AC_PRO_6060065_CANCEL_AR",
                        para: [this.txtCRCA_PK, this.selectedCompany, this.lstBizPlace],
                    };
                    const result = await this._dsoCall(dso, "process", false);
                    if (result.length > 0) {
                        this.showNotification(
                            "success",
                            this.$t("confirm_sucessfull"),
                            "",
                            5000
                        );
                    }
                } else {
                    this.showNotification(
                        "waring",
                        this.$t("alert", "common"),
                        this.$t("please_choose_a_node_first", "common")
                    );
                }
                this.onSearch();
            }
        },
        onAfterLoadGrid() {
            this.headerList = this.$refs.grdHeader.getDataSource();
            let count_issue = 0;
            let amt_tr = 0;
            let amt_bk = 0;
            let vat_amt_ = 0;
            let amt_tr_ar = 0;
            let vat_amt_ar = 0;
            let total_amt_ar = 0;
            let gant_amt = 0;
            for (let i = 0; i < this.headerList.length; i++) {
                if (this.headerList[i].INVOICE_NO_AR !== null) {
                    count_issue++;
                }
                amt_tr += this.headerList[i].TOT_NET_TR_AMT;
                amt_bk += this.headerList[i].TOT_NET_BK_AMT;
                vat_amt_ += this.headerList[i].TOT_VAT_TR_AMT;
                amt_tr_ar += this.headerList[i].TOT_NET_TR_AMT_AR;
                vat_amt_ar += this.headerList[i].TOT_VAT_TR_AMT_AR;
                total_amt_ar += this.headerList[i].TOTAL_AMT;
                gant_amt += this.headerList[i].GAP_AMT;
            }
            this.itemsCount = count_issue + "/" + this.headerList.length;
            this.txtTOT_NET_TR_AMT = this._formatNumber(amt_tr, 0);
            this.txtTOT_NET_BK_AMT = this._formatNumber(amt_bk, 0);
            this.txtTOT_VAT_TR_AMT = this._formatNumber(vat_amt_, 0);
            this.txtTOT_TR_AMT_AR = this._formatNumber(amt_tr_ar, 0);
            this.txtTOT_VAT_AMT_AR = this._formatNumber(vat_amt_ar, 0);
            this.txtTOT_AMT_AR = this._formatNumber(total_amt_ar, 0);
            this.txtTOT_AMT_GANT_AR = this._formatNumber(gant_amt, 0);
        },
        async OnChangeCompany() {
            this.bizPlaceList = [];
            const dso_bizplace_listS = {
                type: "list",
                selpro: "SYS_SEL_BIZ_PLACE_V2",
                para: [this.selectedCompany, this.user.PK],
            };
            this.bizPlaceList = await this._dsoCall(
                dso_bizplace_listS,
                "select",
                false
            );
            if (this.bizPlaceList.length > 0) {
                this.lstBizPlace = this.bizPlaceList[0].PK;
            }
            const dso_trans_slip = {
                type: "list",
                selpro: "LG_F_TRAN_SLIP_LST",
                para: ["LGIN0204", "O100"],
            };
            this.slipTypeList = await this._dsoCall(dso_trans_slip, "select", false);
            this.lstSlipType = this.slipTypeList[0].CODE;

            const dso_type_list = {
                type: "list",
                selpro: "AC_GET_TYPE_AR",
                para: [this.selectedCompany, "ACJS0130"],
            };
            this.typeList = await this._dsoCall(dso_type_list, "select", false);
            this.lstType = this.typeList[0].CODE;

            const parentCodes = ["ACBG0010", "ACJS0130"];
            const results = await this._getCommonCode2(
                parentCodes,
                this.user.TCO_COMPANY_PK
            );

            if (results.length) {
                this.slipStatusList = results[0]; //ACBG0010
                this.slipStatusList.unshift({
                    CODE: "ALL",
                    NAME: this.$t("all", "common"),
                });
                this.lstSlipStatus = "ALL";
            }

        }

        //===========================================================================================================
        //===========================================================================================================
    },
};
</script>
