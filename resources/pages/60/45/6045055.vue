<template>
<v-container fluid class="px-0 pt-0">
    <v-row>
        <v-col cols="12">
            <v-card>
                <v-row dense class="pa-1">
                    <v-col cols="2">
                        <BaseSelect :label="$t('company')" v-model="sel_Company" :lstData="cbo_Company" item-text="TEXT" item-value="PK" @change="onChangeCompany()" />
                        <!-- <v-select dense hide-details item-value="PK" item-text="TEXT" :label="$t('company')" :items="cbo_Company" v-model="sel_Company" @change="onChangeCompany()"></v-select> -->
                    </v-col>
                    <v-col cols="2">
                        <BaseSelect :label="$t('biz_place')" v-model="sel_BizPlace" :lstData="cbo_BizPlace" item-text="TEXT" item-value="PK" />
                        <!-- <v-select dense hide-details :rules="validationRule.require" item-value="PK" item-text="TEXT" :label="$t('biz_place')" :items="cbo_BizPlace" v-model="sel_BizPlace"></v-select> -->
                    </v-col>
                    <v-col cols="2">
                        <BaseDatePicker :label="$t('from')" v-model="from_date" start />
                        <!-- <datePicker :label="$t('from')" :defaultType="'startOfMonth'" @returnValue="from_date = $event"></datePicker> -->
                    </v-col>
                    <v-col cols="2">
                        <BaseDatePicker default :label="$t('to')" v-model="to_date" />
                        <!-- <datePicker :label="$t('to')" @returnValue="to_date = $event"></datePicker> -->
                    </v-col>
                    <v-col cols="2">
                        <BaseSelect :label="$t('search_by')" v-model="sel_SearchBy" :lstData="cbo_SearchBy" item-text="NAME" item-value="CODE" />
                        <!-- <v-select dense hide-details item-value="CODE" item-text="NAME" :label="$t('search_by')" :items="cbo_SearchBy" v-model="sel_SearchBy"></v-select> -->
                    </v-col>
                    <v-spacer />
                    <div class="d-flex">
                        <BaseButton icon_type="search" :btn_text="$t('search')" :disabled="isProcessing" @onclick="onSearch" />
                        <BaseButton icon_type="excel" :btn_text="$t('excel')" :disabled="isProcessing" @onclick="print" />
                        <!-- <v-tooltip bottom>
                                <template v-slot:activator="{ on }">
                                    <v-btn icon tile :color="currentTheme" :disabled="isProcessing" @click="onSearch" v-on="on">
                                        <v-icon>mdi-magnify</v-icon>
                                    </v-btn>
                                </template>
                                <span>{{ $t("search") }}</span>
                            </v-tooltip>
                            <v-tooltip bottom>
                                <template v-slot:activator="{ on }">
                                    <v-btn icon tile color="success" :disabled="isProcessing" @click="print" v-on="on">
                                        <v-icon>mdi-file-excel</v-icon>
                                    </v-btn>
                                </template>
                                <span>{{ $t("export_excel") }}</span>
                            </v-tooltip> -->
                    </div>
                </v-row>
                <v-row dense class="pl-1 pr-1"> 
                    <v-col cols="2">
                        <BaseSelect v-show="sel_SearchBy == 'DEPOSIT'" :label="$t('deposit_account')"  :text_all="$t('select_all')" v-model="sel_DepositAccount" :lstData="cbo_DepositAccount" item-text="BANK_ID" item-value="PK" />
                        <BaseSelect v-show="sel_SearchBy == 'BANK'" :label="$t('bank')" :text_all="$t('select_all')"  v-model="sel_Bank" :lstData="cbo_Bank" item-text="NAME" item-value="CODE" />
                        <!-- <v-select v-show="sel_SearchBy == 'DEPOSIT'" dense hide-details item-value="PK" item-text="BANK_ID" :label="$t('deposit_account')" :items="cbo_DepositAccount" v-model="sel_DepositAccount"></v-select> -->
                        <!-- <v-select v-show="sel_SearchBy == 'BANK'"    dense hide-details item-value="CODE" item-text="NAME" :label="$t('bank')" :items="cbo_Bank" v-model="sel_Bank"></v-select> -->
                    </v-col>

                    <v-col cols="2">
                        <BaseSelect :label="$t('status')" v-model="sel_Status" :lstData="cbo_Status" item-text="NAME" item-value="CODE" />
                        <!-- <v-select dense hide-details item-value="CODE" item-text="NAME" :label="$t('status')" :items="cbo_Status" v-model="sel_Status"></v-select> -->
                    </v-col>
                    <v-col cols="2">
                        <BaseSelect :label="$t('currency')" v-model="sel_Currency" :lstData="cbo_Currency" item-text="NAME" item-value="CODE" />
                        <!-- <v-select dense hide-details item-value="CODE" item-text="NAME" :label="$t('currency')" :items="cbo_Currency" v-model="sel_Currency"></v-select> -->
                    </v-col>
                    <v-col cols="2">
                        <BaseSelect :label="$t('report')" v-model="sel_Report" :lstData="cbo_Report" item-text="NAME" item-value="CODE" />
                        <!-- <v-select dense hide-details item-value="CODE" item-text="NAME" :label="$t('report')" :items="cbo_Report" v-model="sel_Report"></v-select> -->
                    </v-col>
                </v-row>
            </v-card>
        </v-col>
    </v-row>
    <!-- Table -->
    <v-row align="center" justify="center">
        <v-col cols="12" class="py-0">
            <v-card tile v-resize="onResize">
                <DataGridView ref="gridDataList" :header="defaultHeader" :select_mode="multiSelectMode" :sel_procedure="store_gridDataList" :filter_paras="[sel_Company, from_date, to_date, (sel_SearchBy == 'DEPOSIT')?sel_DepositAccount:sel_Bank, sel_Status, sel_Currency, sel_BizPlace]" :max_height="(limitHeight/5*3)-15" />

                <!-- <DxDataGrid column-resizing-mode="widget" key-expr="PK" :allow-column-resizing="true" 
                                :column-auto-width="$vuetify.breakpoint.smAndDown" 
                                :data-source="dataList" 
                                :height="limitHeight - 80" 
                                :show-borders="true" 
                                :show-column-lines="true" :show-row-lines="true" :columns="defaultHeader">
                                    <DxPaging v-if="dataList.length < 500" :page-size="dataList.length" />
                                    <DxScrolling v-else mode="infinite" />
                                    <DxSelection mode="multiple" v-if="multiSelectMode" />
                                    <DxSelection mode="single" v-if="!multiSelectMode" />
                                </DxDataGrid> -->

                <DataGridView ref="gridDataSumList" :header="defaultHeaderSum" :select_mode="multiSelectMode" sel_procedure="AC_SEL_6045055_BANK_SUM" :filter_paras="[sel_Company, from_date, to_date, sel_Status, sel_Currency, sel_BizPlace]" :max_height="(limitHeight/5*1)-20" />
                <!-- <DxDataGrid column-resizing-mode="widget" key-expr="PK" :allow-column-resizing="true" 
                                :column-auto-width="$vuetify.breakpoint.smAndDown" 
                                :data-source="dataSumList" :height="100" :show-borders="true" 
                                :show-column-lines="true" :show-row-lines="true" :columns="defaultHeaderSum">
                                    <DxPaging :page-size="dataSumList.length" />
                                    <DxSelection mode="multiple" v-if="multiSelectMode" />
                                    <DxSelection mode="single" v-if="!multiSelectMode" />
                                </DxDataGrid> -->
                <DataGridView ref="gridDataAccountList" :header="defaultHeaderAccount" :select_mode="multiSelectMode" sel_procedure="AC_SEL_6045055_ACCOUNT" :filter_paras="[sel_Company, from_date, to_date, sel_Status, sel_BizPlace]" :max_height="(limitHeight/5*1)" />
                <!-- <DxDataGrid column-resizing-mode="widget" key-expr="PK" :allow-column-resizing="true" 
                                :column-auto-width="$vuetify.breakpoint.smAndDown" 
                                :data-source="dataAccountList" :height="140" 
                                :show-borders="true" :show-column-lines="true" :show-row-lines="true" :columns="defaultHeaderAccount">
                                    <DxPaging v-if="dataAccountList.length < 500" :page-size="dataAccountList.length" />
                                    <DxScrolling v-else mode="infinite" />
                                    <DxSelection mode="multiple" v-if="multiSelectMode" />
                                    <DxSelection mode="single" v-if="!multiSelectMode" />
                                </DxDataGrid> -->
            </v-card>
        </v-col>
    </v-row>
    <alert-dialog ref="alertDialog"></alert-dialog>
</v-container>
</template>

<script>
export default {
    layout: "default",
    middleware: "user",

    components: {
        datePicker: () => import("@/components/control/DatePicker"),
        alertDialog: () => import("@/components/dialog/AlertDialog")
    },
    data: () => ({
        txtBookCCY: "",
        precision: 2,
        sel_DepositAccount: "",
        sel_SearchBy: "DEPOSIT",
        cbo_DepositAccount: [],
        cbo_Bank: [],
        sel_Bank: "",
        sel_Company: "",
        cbo_Company: [],
        sel_Currency: "%",
        sel_ReportType: "AS", //the same as on form
        sel_Status: "2", //confirm
        cbo_Currency: [],
        reportTypeList: [],
        multiSelectMode: "Single",
        dataList: [],
        dataSumList: [],
        dataAccountList: [],
        from_date: "",
        to_date: "",
        cbo_Status: [],
        cbo_Report: [],
        sel_Report: "",
        cbo_BizPlace: [],
        sel_BizPlace: "",
        store_gridDataList: "",
    }),
    watch: {
        sel_Currency() {
            // this.onSearch();
        },
        sel_ReportType() {
            // this.onSearch();
        },
        sel_Status() {
            // this.onSearch();
        },
        async sel_Company() {
            this.cbo_DepositAccount = await this._getDepositAccount(
                this.sel_Company
            );
            this.cbo_Bank = await this._getBank(this.sel_Company);
        },
    },
    async created() {
        self = this;
        this.sel_Company = this.user.TCO_COMPANY_PK;
        this.getcbo_Company();
        const commoncode = await this._getCommonCode2(
            ["ACAB0110", "EACBK006", "ACBG0040"],
            this.sel_Company
        );
        var copy_ccy = [...commoncode[0]]
        copy_ccy.unshift({
            CODE: "",
            NAME: this.$t("select_all")
        })
        this.cbo_Currency = copy_ccy;
        this.sel_Currency = "";

        //this.cbo_Report = commoncode[1];
        //this.sel_Report = this.cbo_Report[0].CODE;
        const result_Report = await this._getCommonCode('EACBK006', '');
        this.cbo_Report = result_Report;
        this.cbo_Report.forEach((e) => {
            if (e.DEF_YN == "Y") {
                this.sel_Report = e.CODE;
            }
        });
        this.cbo_Bank = await this._getBank(this.sel_Company);
        this.cbo_DepositAccount = await this._getDepositAccount(
            this.sel_Company
        );
        const result = commoncode[2];
        result.forEach((e) => {
            if (e.DEF_YN == "Y") {
                self.txtBookCCY = e.CODE;
                self.precision = e.VAL3;
            }
        });
        //this.sel_Currency = this.txtBookCCY;

        const result_status = await this._getCommonCode('ACBG0010', '');
        this.cbo_Status = [...result_status.filter(x => x.VAL1 == 'Y')];

        const dso_bizplace_list = {
            type: 'list',
            selpro: 'SYS_SEL_BIZ_PLACE_V2',
            para: [this.sel_Company, this.user.PK]
        }
        this.cbo_BizPlace = await this._dsoCall(dso_bizplace_list, 'select', false)
        if (this.cbo_BizPlace.length > 0) {
            this.sel_BizPlace = this.cbo_BizPlace[0].PK;
        }
    },
    computed: {
        defaultHeader() {
            const self = this;
            let head1 = [];
            head1 = [{
                    dataField: "STT",
                    caption: this.$t("no"),
                },
                {
                    dataField: "BANK_ID",
                    caption: this.$t("bank_id"),
                },
                {
                    dataField: "PARTNER_NAME",
                    caption: this.$t("bank_name"),
                },
                {
                    dataField: "CCY",
                    caption: this.$t("ccy"),
                },
                {
                    dataField: "",
                    caption: this.$t("open"),
                    columns: [{
                            dataField: "O_MM_VND_BAL",
                            caption: this.$t(this.txtBookCCY),
                            alignment: "right",
                            customizeText: function ({
                                value
                            }) {
                                return `${self._formatNumber(value, self.precision)}`;
                            },
                        },
                        {
                            dataField: "O_MM_USD_BAL",
                            caption: this.$t("other_ccy"),
                            alignment: "right",
                            customizeText: function ({
                                value
                            }) {
                                return `${self._formatNumber(value, 2)}`;
                            },
                        },
                        {
                            dataField: "O_MM_BOOK_BAL",
                            caption: this.$t("book"),
                            alignment: "right",
                            customizeText: function ({
                                value
                            }) {
                                return `${self._formatNumber(value, self.precision)}`;
                            },
                        },
                    ],
                },
                {
                    dataField: "",
                    caption: this.$t("deposit"),
                    columns: [{
                            dataField: "DR_VND_BAL",
                            caption: this.$t(this.txtBookCCY),
                            alignment: "right",
                            customizeText: function ({
                                value
                            }) {
                                return `${self._formatNumber(value, self.precision)}`;
                            },
                        },
                        {
                            dataField: "DR_USD_BAL",
                            caption: this.$t("other_ccy"),
                            alignment: "right",
                            customizeText: function ({
                                value
                            }) {
                                return `${self._formatNumber(value, 2)}`;
                            },
                        },
                        {
                            dataField: "DR_BOOK_BAL",
                            caption: this.$t("book"),
                            alignment: "right",
                            customizeText: function ({
                                value
                            }) {
                                return `${self._formatNumber(value, self.precision)}`;
                            },
                        },
                    ],
                },
                {
                    dataField: "",
                    caption: this.$t("withdraw"),
                    columns: [{
                            dataField: "CR_VND_BAL",
                            caption: this.$t(this.txtBookCCY),
                            alignment: "right",
                            customizeText: function ({
                                value
                            }) {
                                return `${self._formatNumber(value, self.precision)}`;
                            },
                        },
                        {
                            dataField: "CR_USD_BAL",
                            caption: this.$t("other_ccy"),
                            alignment: "right",
                            customizeText: function ({
                                value
                            }) {
                                return `${self._formatNumber(value, 2)}`;
                            },
                        },
                        {
                            dataField: "CR_BOOK_BAL",
                            caption: this.$t("book"),
                            alignment: "right",
                            customizeText: function ({
                                value
                            }) {
                                return `${self._formatNumber(value, self.precision)}`;
                            },
                        },
                    ],
                },
                {
                    dataField: "",
                    caption: this.$t("end"),
                    columns: [{
                            dataField: "CL_VND_BAL",
                            caption: this.$t(this.txtBookCCY),
                            alignment: "right",
                            customizeText: function ({
                                value
                            }) {
                                return `${self._formatNumber(value, self.precision)}`;
                            },
                        },
                        {
                            dataField: "CL_USD_BAL",
                            caption: this.$t("other_ccy"),
                            alignment: "right",
                            customizeText: function ({
                                value
                            }) {
                                return `${self._formatNumber(value, 2)}`;
                            },
                        },
                        {
                            dataField: "CL_BOOK_BAL",
                            caption: this.$t("book"),
                            alignment: "right",
                            customizeText: function ({
                                value
                            }) {
                                return `${self._formatNumber(value, self.precision)}`;
                            },
                        },
                    ],
                },
            ];

            return head1;
        },
        defaultHeaderSum() {
            const self = this;
            let head1 = [];
            head1 = [{
                    dataField: "",
                    caption: this.$t("open"),
                    columns: [{
                            dataField: "O_MM_VND_BAL",
                            caption: this.$t(this.txtBookCCY),
                            alignment: "right",
                            customizeText: function ({
                                value
                            }) {
                                return `${self._formatNumber(value, self.precision)}`;
                            },
                        },
                        {
                            dataField: "O_MM_USD_BAL",
                            caption: this.$t("other_ccy"),
                            alignment: "right",
                            customizeText: function ({
                                value
                            }) {
                                return `${self._formatNumber(value, 2)}`;
                            },
                        },
                        {
                            dataField: "O_MM_BOOK_BAL",
                            caption: this.$t("book"),
                            alignment: "right",
                            customizeText: function ({
                                value
                            }) {
                                return `${self._formatNumber(value, self.precision)}`;
                            },
                        },
                    ],
                },
                {
                    dataField: "",
                    caption: this.$t("deposit"),
                    columns: [{
                            dataField: "DR_VND_BAL",
                            caption: this.$t(this.txtBookCCY),
                            alignment: "right",
                            customizeText: function ({
                                value
                            }) {
                                return `${self._formatNumber(value, self.precision)}`;
                            },
                        },
                        {
                            dataField: "DR_USD_BAL",
                            caption: this.$t("other_ccy"),
                            alignment: "right",
                            customizeText: function ({
                                value
                            }) {
                                return `${self._formatNumber(value, 2)}`;
                            },
                        },
                        {
                            dataField: "DR_BOOK_BAL",
                            caption: this.$t("book"),
                            alignment: "right",
                            customizeText: function ({
                                value
                            }) {
                                return `${self._formatNumber(value, self.precision)}`;
                            },
                        },
                    ],
                },
                {
                    dataField: "",
                    caption: this.$t("withdraw"),
                    columns: [{
                            dataField: "CR_VND_BAL",
                            caption: this.$t(this.txtBookCCY),
                            alignment: "right",
                            customizeText: function ({
                                value
                            }) {
                                return `${self._formatNumber(value, self.precision)}`;
                            },
                        },
                        {
                            dataField: "CR_USD_BAL",
                            caption: this.$t("other_ccy"),
                            alignment: "right",
                            customizeText: function ({
                                value
                            }) {
                                return `${self._formatNumber(value, 2)}`;
                            },
                        },
                        {
                            dataField: "CR_BOOK_BAL",
                            caption: this.$t("book"),
                            alignment: "right",
                            customizeText: function ({
                                value
                            }) {
                                return `${self._formatNumber(value, self.precision)}`;
                            },
                        },
                    ],
                },
                {
                    dataField: "",
                    caption: this.$t("end"),
                    columns: [{
                            dataField: "CL_VND_BAL",
                            caption: this.$t(this.txtBookCCY),
                            alignment: "right",
                            customizeText: function ({
                                value
                            }) {
                                return `${self._formatNumber(value, self.precision)}`;
                            },
                        },
                        {
                            dataField: "CL_USD_BAL",
                            caption: this.$t("other_ccy"),
                            alignment: "right",
                            customizeText: function ({
                                value
                            }) {
                                return `${self._formatNumber(value, 2)}`;
                            },
                        },
                        {
                            dataField: "CL_BOOK_BAL",
                            caption: this.$t("book"),
                            alignment: "right",
                            customizeText: function ({
                                value
                            }) {
                                return `${self._formatNumber(value, self.precision)}`;
                            },
                        },
                    ],
                },
            ];

            return head1;
        },
        defaultHeaderAccount() {
            const self = this;
            let head1 = [];
            head1 = [{
                    dataField: "PK",
                    caption: this.$t("no"),
                },
                {
                    dataField: "",
                    caption: this.$t("account"),
                    columns: [{
                            dataField: "AC_CD",
                            caption: this.$t("code"),
                        },
                        {
                            dataField: "AC_NM",
                            caption: this.$t("name"),
                        },
                    ],
                },
                {
                    dataField: "CCY",
                    caption: this.$t("ccy"),
                },
                {
                    dataField: "",
                    caption: this.$t("open"),
                    columns: [{
                            dataField: "O_MM_VND_BAL",
                            caption: this.$t(this.txtBookCCY),
                            alignment: "right",
                            customizeText: function ({
                                value
                            }) {
                                return `${self._formatNumber(value, self.precision)}`;
                            },
                        },
                        {
                            dataField: "O_MM_USD_BAL",
                            caption: this.$t("other_ccy"),
                            alignment: "right",
                            customizeText: function ({
                                value
                            }) {
                                return `${self._formatNumber(value, 2)}`;
                            },
                        },
                        {
                            dataField: "O_MM_BOOK_BAL",
                            caption: this.$t("book"),
                            alignment: "right",
                            customizeText: function ({
                                value
                            }) {
                                return `${self._formatNumber(value, self.precision)}`;
                            },
                        },
                    ],
                },
                {
                    dataField: "",
                    caption: this.$t("deposit"),
                    columns: [{
                            dataField: "DR_VND_BAL",
                            caption: this.$t(this.txtBookCCY),
                            alignment: "right",
                            customizeText: function ({
                                value
                            }) {
                                return `${self._formatNumber(value, self.precision)}`;
                            },
                        },
                        {
                            dataField: "DR_USD_BAL",
                            caption: this.$t("other_ccy"),
                            alignment: "right",
                            customizeText: function ({
                                value
                            }) {
                                return `${self._formatNumber(value, 2)}`;
                            },
                        },
                        {
                            dataField: "DR_BOOK_BAL",
                            caption: this.$t("book"),
                            alignment: "right",
                            customizeText: function ({
                                value
                            }) {
                                return `${self._formatNumber(value, self.precision)}`;
                            },
                        },
                    ],
                },
                {
                    dataField: "",
                    caption: this.$t("withdraw"),
                    columns: [{
                            dataField: "CR_VND_BAL",
                            caption: this.$t(this.txtBookCCY),
                            alignment: "right",
                            customizeText: function ({
                                value
                            }) {
                                return `${self._formatNumber(value, self.precision)}`;
                            },
                        },
                        {
                            dataField: "CR_USD_BAL",
                            caption: this.$t("other_ccy"),
                            alignment: "right",
                            customizeText: function ({
                                value
                            }) {
                                return `${self._formatNumber(value, 2)}`;
                            },
                        },
                        {
                            dataField: "CR_BOOK_BAL",
                            caption: this.$t("book"),
                            alignment: "right",
                            customizeText: function ({
                                value
                            }) {
                                return `${self._formatNumber(value, self.precision)}`;
                            },
                        },
                    ],
                },
                {
                    dataField: "",
                    caption: this.$t("end"),
                    columns: [{
                            dataField: "CL_VND_BAL",
                            caption: this.$t(this.txtBookCCY),
                            alignment: "right",
                            customizeText: function ({
                                value
                            }) {
                                return `${self._formatNumber(value, self.precision)}`;
                            },
                        },
                        {
                            dataField: "CL_USD_BAL",
                            caption: this.$t("other_ccy"),
                            alignment: "right",
                            customizeText: function ({
                                value
                            }) {
                                return `${self._formatNumber(value, 2)}`;
                            },
                        },
                        {
                            dataField: "CL_BOOK_BAL",
                            caption: this.$t("book"),
                            alignment: "right",
                            customizeText: function ({
                                value
                            }) {
                                return `${self._formatNumber(value, self.precision)}`;
                            },
                        },
                    ],
                },
            ];

            return head1;
        },
        limitHeight() {
            return this.windowHeight - 180;
        },
        cbo_SearchBy() {
            return [{
                    CODE: "DEPOSIT",
                    NAME: this.$t("deposit_account")
                },
                {
                    CODE: "BANK",
                    NAME: this.$t("bank")
                },
            ];
        },
        user() {
            return this.$store.getters["auth/user"];
        },
    },
    methods: {
        async getcbo_Company() {
            const dso = {
                type: "list",
                selpro: "SYS_SEL_LIST_COMPANY",
                para: [this.user.PK],
            };
            const result = await this._dsoCall(dso, "select", false);
            if (result) {
                this.cbo_Company = result;
                this.sel_Company = this.cbo_Company[0].PK;
            } else {
                this.cbo_Company = [];
                this.sel_Company = "";
            }
        },
        async onChangeCompany() {
            this.cbo_BizPlace = [];
            const dso_bizplace_list = {
                type: 'list',
                selpro: 'SYS_SEL_BIZ_PLACE_v2',
                para: [this.sel_Company, this.user.PK]
            }
            this.cbo_BizPlace = await this._dsoCall(dso_bizplace_list, 'select', false)
            if (this.cbo_BizPlace.length > 0) {
                this.sel_BizPlace = this.cbo_BizPlace[0].PK;
            }
        },
        async onSearch() {
            if (this.sel_SearchBy == "DEPOSIT") {
                this.store_gridDataList = "AC_SEL_6045055_DEPOSIT";

                //    let dso = {
                //         type: "grid",
                //         selpro: "AC_SEL_6045055_DEPOSIT",
                //         para: [
                //             this.sel_Company,
                //             this.from_date,
                //             this.to_date,
                //             this.sel_DepositAccount,
                //             this.sel_Status,
                //             this.sel_Currency,
                //             this.sel_BizPlace
                //         ],
                //     };
                //     let result = await this._dsoCall(dso, "select", false);
                //     if (result) {
                //         this.dataList = result;
                //     }
            } else {
                this.store_gridDataList = "AC_SEL_6045055_BANK";
                // let dso = {
                //     type: "grid",
                //     selpro: "AC_SEL_6045055_BANK",
                //     para: [
                //         this.sel_Company,
                //         this.from_date,
                //         this.to_date,
                //         this.sel_Bank,
                //         this.sel_Status,
                //         this.sel_Currency,
                //         this.sel_BizPlace
                //     ],
                // };
                // let result = await this._dsoCall(dso, "select", false);
                // if (result) {
                //     this.dataList = result;
                // }
            }
            this.$refs.gridDataList.loadData();
            this.$refs.gridDataSumList.loadData();
            this.$refs.gridDataAccountList.loadData();
            // let dso = {
            //     type: "grid",
            //     selpro: "AC_SEL_6045055_BANK_SUM",
            //     para: [
            //         this.sel_Company,
            //         this.from_date,
            //         this.to_date,
            //         this.sel_Status,
            //         this.sel_Currency,
            //         this.sel_BizPlace
            //     ],
            // };
            // let result = await this._dsoCall(dso, "select", false);
            // if (result) {
            //     this.dataSumList = result;
            // }

            // dso = {
            //     type: "grid",
            //     selpro: "AC_SEL_6045055_ACCOUNT",
            //     para: [
            //         this.sel_Company,
            //         this.from_date,
            //         this.to_date,
            //         this.sel_Status,
            //         this.sel_BizPlace
            //     ],
            // };
            // result = await this._dsoCall(dso, "select", false);
            // if (result) {
            //     this.dataAccountList = result;
            // } 
        },
        async print() {
            var company_info = this.cbo_Company.find(x => x.PK == this.sel_Company);
            var report_info = this.cbo_Report.find(x => x.CODE == this.sel_Report);
            var BizPlace_info = this.cbo_BizPlace.find(x => x.PK == this.sel_BizPlace);
            var _rate_usd = await this._getExchangeRate(this.to_date, this.sel_Company, 'USD');
            if (report_info.VAL1 == "" || report_info.VAL1 == "null" || report_info.VAL1 == null || report_info.VAL1 == undefined) {
                var MSG_ERR = "PLS_REGISTER_REPORT_ID_WITH_COMONCODE_" + "EACBK006";
                this.$refs.alertDialog.showAlert("error", "Error", MSG_ERR);
                return;
            }
            var param = [{
                P_RPT_ID: report_info.VAL1,
                P_RPT_URL: report_info.VAL2,
                P_RPT_FILE: report_info.VAL3,
                P_COMP_ID: company_info.PARTNER_ID,
                P_COMP_NM: company_info.TEXT,
                P_COMP_TAX: company_info.TAX_CODE,
                P_COMP_ADD: company_info.ADDR2,
                P_COMPANY: this.sel_Company,
                P_FR_DATE: this.from_date,
                P_TO_DATE: this.to_date,
                P_DEPOSIT_ACC: this.sel_DepositAccount,
                P_STATUS: this.sel_Status,
                P_CCY: this.sel_Currency,
                P_BOOK_CCY: this.txtBookCCY,
                P_TCO_BUSPLACE_PK: this.sel_BizPlace,
                P_BIZ_ID: BizPlace_info.NAME,
                P_BIZ_NM: BizPlace_info.LOC_NM,
                P_BIZ_TAX: BizPlace_info.TAX_CD,
                P_BIZ_ADD: BizPlace_info.ADDR_NM1,
                P_RATE: ((this.txtBookCCY=='VND')?1:_rate_usd),
            }];

            var file_nm = report_info.NAME + "_" + this.user.USER_ID + ".xlsx";
            var url_path = "/report/" + report_info.VAL1 + "/" + report_info.VAL3;
            try {
                const result = await this.$axios.$get(url_path, {
                    responseType: "blob",
                    params: {
                        para: param
                    }
                });
                if (result) {

                    this._ExcelSaveAs(result, file_nm);
                } else {
                    this.showNotification("danger", this.$t("fail_to_export_report"), "", 4000);
                }
            } catch (e) {
                this.showNotification("danger", e.message, "", 4000);
            }
        },
    },
};
/*==================================================================== END export default  ========================================================================================*/
</script><!-- === vng-154 dvg ===-->
<!-- ================================================================= END SCRIPT  ============================================================================================== -->
