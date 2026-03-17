<template>
<v-container fluid class="px-0 pt-0">
    <v-row>
        <v-col cols="12">
            <v-card>
                <v-container fluid class="pt-0">
                    <v-row dense>
                      <v-spacer/>
                        <div class='d-flex'>
                            <BaseButton icon_type="search" :btn_text="$t('search')" :disabled="isProcessing" @onclick="onSearch" />
                            <BaseButton icon_type="cancel" :btn_text="$t('cancel')" :disabled="isProcessing" @onclick="onCancel" />
                        </div>
                    </v-row>
                    <v-row dense align="center">
                        <v-col cols="2">
                            <v-select dense hide-details item-value="PK" item-text="TEXT" :label="$t('company')" :items="companyList" v-model="selectedCompany" @change="onChangeCompany"></v-select>
                        </v-col>
                        <v-col cols="2">
                            <v-select dense hide-details :rules="validationRule.require" item-value="PK" item-text="TEXT" :label="$t('biz_place')" :items="bizPlaceList" v-model="lstBizPlace"></v-select>
                        </v-col>
                        <v-col cols="1">
                            <datePicker :label="$t('from')" :defaultType="'startOfMonth'" @returnValue="from_date = $event">
                            </datePicker>
                        </v-col>
                        <v-col cols="1">
                            <datePicker :label="$t('to')" @returnValue="to_date = $event">
                            </datePicker>
                        </v-col>
                        <v-col cols="1">
                            <v-select disabled dense hide-details item-value="CODE" item-text="NAME" :label="$t('status', 'acnt')" :items="statusList" v-model="selectedStatus"></v-select>
                        </v-col>
                        <v-col cols="1">
                            <v-select dense hide-details item-value="CODE" item-text="NAME" :label="$t('voucher_type')" :items="voucherTypeList" v-model="selectedVoucherType"></v-select>
                        </v-col>
                        <v-col cols="1">
                            <v-select dense hide-details item-value="CODE" item-text="NAME" :label="$t('transaction_type')" :items="transTypeList" v-model="selectedTransType"></v-select>
                        </v-col>
                        <v-col cols="1">
                            <v-text-field clearable dense hide-details :label="$t('voucher_no')" @keypress.enter="onSearch" v-model="txtVoucherNo"></v-text-field>
                        </v-col>
                        <v-col cols="1">
                            <v-text-field clearable dense hide-details :label="$t('seq')" @keypress.enter="onSearch" v-model="txtSeq"></v-text-field>
                        </v-col> 
                        <!-- <v-col cols="1" align="right">
                            <v-tooltip bottom>
                                <template v-slot:activator="{ on }">
                                    <v-btn icon tile :color="currentTheme" :disabled="isProcessing" @click="onSearch" v-on="on">
                                        <v-icon>mdi-magnify</v-icon>
                                    </v-btn>
                                </template>
                                <span>{{ $t("search") }}</span>
                            </v-tooltip>
                            <v-tooltip bottom>
                                <template v-slot:activator="{ on }">
                                    <v-btn icon tile color="error" :disabled="isProcessing" @click="onCancel" v-on="on">
                                        <v-icon>mdi-cancel</v-icon>
                                    </v-btn>
                                </template>
                                <span>{{ $t("cancel") }}</span>
                            </v-tooltip>
                        </v-col> -->
                    </v-row>
                    <!-- Table -->
                    <v-row align="center" justify="center">
                        <v-col cols="12" class="py-0">
                            <v-card tile v-resize="onResize">
                               <DataGridView ref="dataList" :max_height="limitHeight-50" select_mode="Multiple" 
                               :header="defaultHeader" @cellDblClick="onRowDblClick" :filterRow="true"
                               @onSelectionChanged="onSelectionChanged" sel_procedure="ac_sel_6030040_cancel" 
                               :filter_paras="[  selectedCompany,from_date,to_date,selectedTransType,selectedVoucherType,selectedStatus,txtVoucherNo,txtSeq,lstBizPlace  ]" />

                                <!-- <DxDataGrid column-resizing-mode="widget" key-expr="PK" :allow-column-resizing="true" :column-auto-width="$vuetify.breakpoint.smAndDown"
                                 :data-source="dataList" :height="limitHeight" :show-borders="true" :show-column-lines="true" :show-row-lines="true" 
                                 :onRowDblClick="onRowDblClick" @selection-changed="onSelectionChanged" :columns="defaultHeader">
                                    <DxPaging :page-size="dataList.length" />
                                    <DxSelection mode="multiple" v-if="true" />
                                </DxDataGrid> -->
                            </v-card>
                        </v-col>
                    </v-row>
                </v-container>
            </v-card>
        </v-col>
    </v-row>
    <confirm-dialog ref="refConfirmDialog" @onConfirm="callbackConfirm"></confirm-dialog>
    <account-slip-dialog ref="accountSlipDialog" :seqArray="seqArray" :currentSeq="currentSeq" />
</v-container>
</template>

<script>
export default {
    layout: "default",
    middleware: "user",

    components: {
        datePicker: () => import("@/components/control/DatePicker"),
        ConfirmDialog: () => import("@/components/dialog/ConfirmDialog"),
        AccountSlipDialog: () => import("@/components/dialog/AccountSlipDialog")
    },
    data: () => ({
        selectedRowsDatas: [],
        statusList: [],
        selectedCompany: "",
        companyList: [],
        selectedStatus: "0", //approve
        txtSeq: "",
        multiSelectMode: false,
        dataList: [],
        txtVoucherNo: "",
        defaultHeader: [],
        voucherTypeList: [],
        selectedVoucherType: "%",
        from_date: "",
        to_date: "",
        transTypeList: [],
        selectedTransType: "%",
        currentSeq: null,
        seqArray: [],
        bizPlaceList: [],
        lstBizPlace: ""
    }),

    watch: {
        selectedStatus() {
            this.onSearch();
        },
        _waitingChangeLang: function (value) {
            if (!value) {
                this.BuildHeader();
            }
        }
    },
    async created() {
        this.selectedCompany = this.user.TCO_COMPANY_PK;
        this.getCompanyList();
        this.statusList = await this._getCommonCode("ACBG0010");
        this.statusList.push({
            CODE: "%",
            NAME: "<ALL>"
        });
        this.voucherTypeList = await this._getCommonCode("ACBG0130");
        this.voucherTypeList.push({
            CODE: "%",
            NAME: "<ALL>"
        });
        this.transTypeList = await this._getTransTypeList(this.selectedCompany);
        this.transTypeList.push({
            CODE: "%",
            NAME: "<ALL>"
        });
        this.BuildHeader();
    },
    computed: {
        limitHeight() {
            return this.windowHeight - 200;
        },
        user() {
            return this.$store.getters["auth/user"];
        }
    },

    methods: {
        async callbackConfirm(p_item) {
            let pk = "";
            this.selectedRowsDatas.forEach(e => {
                pk += e.PK + ",";
            });
            if (pk.length > 0) {
                const dso = {
                    type: "process",
                    updpro: "ac_pro_6030040_cancel",
                    para: [
                        this.selectedCompany,
                        pk,
                        this.selectedRowsDatas.length,
                        p_item
                    ]
                };
                const result = await this._dsoCall(dso, "update", false);
                if (result) {
                    this.onSearch();
                    //this.dataList = result;
                }
            }
        },
        onSelectionChanged({
            selectedRowsData
        }) {
            this.selectedRowsDatas = selectedRowsData;
        },
        BuildHeader() {
            let head1 = [];
            const self = this;
            head1 = [{
                    dataField: "ROWN",
                    caption: this.$t("row"),
                    width: "100"
                },
                {
                    dataField: "PK",
                    caption: this.$t("seq"),
                    width: "100"
                },
                {
                    dataField: "VOUCHER_NO",
                    caption: this.$t("voucher_no"),
                    width: "100"
                },
                {
                    dataField: "TR_DATE",
                    caption: this.$t("trans_date"),
                    width: "100",
                    dataType: "date",
                    format: this.curLang.DATE_FORMAT
                },
                {
                    dataField: "PRPS_NO",
                    caption: this.$t("proposal_no"),
                    width: "100"
                },
                {
                    dataField: "APPROVE_DATE",
                    caption: this.$t("approve_date"),
                    width: "100",
                    dataType: "date",
                    format: this.curLang.DATE_FORMAT
                },
                {
                    dataField: "CRT_BY",
                    caption: this.$t("crt_by"),
                    width: "100"
                },
                {
                    dataField: "TR_TYPE",
                    caption: this.$t("tr_type"),
                    width: "100"
                },
                {
                    dataField: "TR_TPNM",
                    caption: this.$t("tr_tpnm"),
                    width: "100"
                },
                {
                    dataField: "AMOUNT",
                    caption: this.$t("amount"),
                    width: "100",
                    alignment: "right",
                    /*customizeText: function({ value }) {
                         return `${self._formatNumber(value, 0)}`;
                        }*/
                },
                {
                    dataField: "DESCRIPTION",
                    caption: this.$t("description"),
                    width: "100"
                },
                {
                    dataField: "DESCRIPTION_LOCAL",
                    caption: this.$t("description_local"),
                    width: "100"
                },
                {
                    dataField: "CANCEL_CAUSE",
                    caption: this.$t("cancel_cause"),
                    width: "100"
                }
            ];
            this.defaultHeader = head1;
        },
        async getCompanyList() {
            const dso = {
                type: "list",
                selpro: "SYS_SEL_LIST_COMPANY",
                para: [this.user.PK]
            };
            const result = await this._dsoCall(dso, "select", false);
            if (result) {
                this.companyList = result;
                this.selectedCompany = this.companyList[0].PK;
            } else {
                this.companyList = [];
            }
            const dso_bizplace_list = {
                type: 'list',
                selpro: 'SYS_SEL_BIZ_PLACE_V2',
                para: [this.selectedCompany, this.user.PK]
            }
            this.bizPlaceList = await this._dsoCall(dso_bizplace_list, 'select', false)
            if (this.bizPlaceList.length > 0) {
                this.lstBizPlace = this.bizPlaceList[0].PK;
            }
        },
        async onChangeCompany() {
            this.bizPlaceList = [];
            const dso_bizplace_list = {
                type: 'list',
                selpro: 'SYS_SEL_BIZ_PLACE_v2',
                para: [this.selectedCompany, this.user.PK]
            }
            this.bizPlaceList = await this._dsoCall(dso_bizplace_list, 'select', false)
            if (this.bizPlaceList.length > 0) {
                this.lstBizPlace = this.bizPlaceList[0].PK;
            }
        },
        async onSearch() {
           this.$refs.dataList.loadData();
            // const dso = {
            //     type: "grid",
            //     selpro: "ac_sel_6030040_cancel",
            //     para: [
            //         this.selectedCompany,
            //         this.from_date,
            //         this.to_date,
            //         this.selectedTransType,
            //         this.selectedVoucherType,
            //         this.selectedStatus,
            //         this.txtVoucherNo,
            //         this.txtSeq,
            //         this.lstBizPlace
            //     ]
            // };
            // const result = await this._dsoCall(dso, "select", false);
            // if (result) {
            //     this.dataList = result;
            // }
        },
        onCancel() {
            if (this.selectedRowsDatas.length == 0) {
                return this.showNotification(
                    "warning",
                    this.$t("please_select_data_to_cancel"),
                    "",
                    5000
                );
            }
            this.$refs.refConfirmDialog.showConfirm(
                this.$t("do_you_want_to_cancel_slip"), null, true
            );
        },
        onRowDblClick({
              rowType,
            data
        }) {
           if (rowType === "data") {
                this.currentSeq = data.PK
                this.seqArray = this.$refs.dataList.getDataSource().map(x => x.PK)
                this.$refs.accountSlipDialog.dialogIsShow = true
            } 
        }
    }
};
</script>
