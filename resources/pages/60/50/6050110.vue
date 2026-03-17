<template>
<v-container fluid class="px-0 pt-0" v-resize="onResize">
    <v-row no-gutters>
        <v-col md="12" fluid class="pa-1">
            <v-card class="pa-2 py-0" outlined tile>
                <v-row no-gutters>
                    <v-col cols="4" class="pl-5 pt-3">
                        <v-select dense outlined hide-details item-value="PK" item-text="TEXT" :label="$t('company')" :items="companyList" v-model="selectedCompany"></v-select>
                    </v-col>
                    <!-- biz place-->
                    <v-col cols="3" class="pl-5 pt-3">
                        <v-select dense outlined :rules="validationRule.require" hide-details item-value="PK" item-text="TEXT" :label="$t('biz_place')" :items="bizPlaceList" v-model="lstBizPlace"></v-select>
                    </v-col>
                    <v-col cols="4" class="pl-5 pt-3">
                        <v-text-field ref="txtItemName" clearable dense hide-details :label="$t('item')" @keypress.enter="search" outlined @dblclick="openGroupItemtDialog" v-model="txtItemName">
                        </v-text-field>
                    </v-col>
                    <v-col cols="1" dense align="right" class="pt-3">
                        <v-tooltip bottom>
                            <template v-slot:activator="{ on }">
                                <v-btn icon tile color="cyan darken-1" :disabled="isProcessing" @click="On_Click()" v-on="on">
                                    <v-icon>mdi-magnify</v-icon>
                                </v-btn>
                            </template>
                            <span>{{ $t("search") }}</span>
                        </v-tooltip>
                    </v-col>
                </v-row>
                <v-row no-gutters>
                    <v-col cols="2" class="pl-5 pt-3">
                        <datePicker outlined dense :defaultType="'startOfMonth'" :inputValue="from_date" :label="$t('from_date')" @returnValue="from_date = $event"></datePicker>
                    </v-col>
                    <v-col cols="2" class="pl-1 pt-3">
                        <datePicker outlined dense :inputValue="to_date" :label="$t('to_date')" @returnValue="to_date = $event"></datePicker>
                    </v-col>
                    <v-col cols="3" class="pl-5 pt-3">
                        <v-select outlined dense hide-details item-value="CODE" item-text="NAME" :label="$t('status')" :items="statusList" v-model="selectedStatus"></v-select>
                    </v-col>
                    <v-col cols="4" class="pl-5 pt-3">
                        <v-text-field clearable dense hide-details :label="$t('invoice_no')" outlined v-model="txtInvoiceNo">
                        </v-text-field>
                    </v-col>
                </v-row>
                <v-row align="center" justify="space-between" no-gutters>
                    <v-col md="12" class="pa-1 pt-5">
                        <DataGridView ref="grdMaster" :header="HeaderMaster" :fillter="true" sel_procedure="AC_SEL_6050110" upd_procedure="" select_mode="Single" :update_paras="[             
                      ]" :filter_paras="[
                      this.selectedCompany,
                      this.lstBizPlace,
                      this.from_date,
                      this.to_date,
                      this.txtItemName,
                      this.selectedStatus,
                      this.txtInvoiceNo,
                      ]" :is_allow_paste="false" :max_height="limitHeight" />
                    </v-col>
                </v-row>
            </v-card>
        </v-col>
    </v-row>
    <item-acc-group-dialog ref="groupItemDialog" @returnGrpItemInfo="mappingItem"></item-acc-group-dialog>
</v-container>
</template>

<script>
export default {

    layout: 'default',
    middleware: 'user',

    components: {
        DataGridView: () => import("@/components/control/DataGridView"),
        ConfirmDialog: () => import("@/components/dialog/ConfirmDialog"),
        ItemAccGroupDialog: () => import("@/components/dialog/ItemAccGroupDialog"),
        transactionTypeDialog: () =>
            import("@/components/dialog/TransactionTypeDialog"),
        datePicker: () => import("@/components/control/DatePicker"),
    },

    data: () => ({
        selectedCompany: "",
        companyList: [],
        from_date: "",
        to_date: "",

        txtItemName: "",
        txtItemCode: "",
        TAC_ITEM_PK: "",
        statusList: [],
        selectedStatus: "",
        txtInvoiceNo: "",
        bizPlaceList: [],
        lstBizPlace: "",

        MST_PK: "",

    }),
    async created() {
        //this.selectedCompany = this.user.TCO_COMPANY_PK;
        this.getCompanyList();
        this.companyList = await this._getCompanyByUser(this.user.PK);
        this.selectedCompany =
            this.user.TCO_COMPANY_PK > 0 ?
            this.user.TCO_COMPANY_PK :
            this.companyList[0].PK;
        const self = this;

        const commoncode = await this._getCommonCode2(
            [
                "ACBG0010",
            ],
            this.selectedCompany
        );
        this.statusList = commoncode[0];
        this.statusList.push({
            CODE: "",
            NAME: this.$t("all")
        });

        this.getBizPlaceList();

    },
    mounted() {},

    computed: {
        user() {
            return this.$store.getters["auth/user"]
        },

        limitHeight() {
            return this.windowHeight - 250;
        },
        HeaderMaster() {
            return [{
                    dataField: "TR_SEQ",
                    caption: this.$t("seq"),
                    allowEditing: false
                },
                {
                    dataField: "TR_DATE",
                    caption: this.$t("trans_date"),
                    allowEditing: false,
                    dataType: "date",
                    format: this.curLang.DATE_FORMAT,
                },
                {
                    dataField: "VOUCHERNO",
                    caption: this.$t("voucher_no"),
                    allowEditing: false
                },
                {
                    dataField: "INVOICE_DATE",
                    caption: this.$t("invoice_date"),
                    allowEditing: false,
                    dataType: "date",
                    format: this.curLang.DATE_FORMAT,
                },
                {
                    dataField: "ISSUED_INVOICE",
                    caption: this.$t("invoice_no"),
                    allowEditing: false
                },
                {
                    dataField: "SERIAL",
                    caption: this.$t("serial_no"),
                    allowEditing: false
                },
                {
                    dataField: "CCY",
                    caption: this.$t("ccy"),
                    allowEditing: false,
                },
                {
                    dataField: "VENDOR_NAME",
                    caption: this.$t("customer"),
                    allowEditing: false,
                },
                {
                    caption: this.$t("item"),
                    columns: [{
                            dataField: "ITEM_CODE",
                            caption: this.$t("code"),
                            allowEditing: false,
                        },
                        {
                            dataField: "ITEM_NAME",
                            caption: this.$t("name"),
                            allowEditing: false,
                        }
                    ]
                },
                {
                    caption: this.$t("account"),
                    width: "200",
                    columns: [{
                            dataField: "AC_CD",
                            caption: this.$t("code"),
                            allowEditing: false
                        },
                        {
                            dataField: "AC_NM",
                            caption: this.$t("name"),
                            allowEditing: false
                        }
                    ]
                },
                {
                    caption: this.$t("net_amount"),
                    columns: [{
                            dataField: "NET_TRANS_AMT",
                            caption: this.$t("trans"),
                            allowEditing: false,
                            dataType: 'number',
                            formatFloat: 2,
                            summaryType: 'sum',
                        },
                        {
                            dataField: "NET_BOOKS_AMT",
                            caption: this.$t("book"),
                            allowEditing: false,
                            dataType: 'number',
                            formatFloat: 2,
                            summaryType: 'sum',
                        }
                    ]
                },
                {
                    caption: this.$t("allocate_amount"),
                    columns: [{
                            dataField: "TRANS_AMT_ALLOCATE",
                            caption: this.$t("trans"),
                            allowEditing: false,
                            dataType: 'number',
                            formatFloat: 2,
                            summaryType: 'sum',
                        },
                        {
                            dataField: "BOOKS_AMT_ALLOCATE",
                            caption: this.$t("book"),
                            allowEditing: false,
                            dataType: 'number',
                            formatFloat: 2,
                            summaryType: 'sum',
                        }
                    ]
                },
                {
                    dataField: "VAT_REMARK2",
                    caption: this.$t("description"),
                    allowEditing: false
                },
                {
                    dataField: "APVOUCHER",
                    caption: this.$t("ap_voucher_no"),
                    allowEditing: false
                },
                {
                    dataField: "OAP_APVOUCHER",
                    caption: this.$t("oap_voucher_no"),
                    allowEditing: false
                },
            ];
        },
    },

    methods: {
        openGroupItemtDialog() {
            this.$refs.groupItemDialog.dialogIsShow = true;
        },
        mappingItem(item) {
            this.TAC_ITEM_PK = item.PK;
            this.txtItemName = item.ITEM_CODE + " - " + item.ITEM_NAME;
            this.txtItemCode = item.ITEM_CODE;
        },
        async On_Click() {
            await this.$refs.grdMaster.loadData();
        },
        async getBizPlaceList() {
            const dso_bizplace_list = {
                type: 'list',
                selpro: 'SYS_SEL_BIZ_PLACE_V2',
                para: [this.selectedCompany, this.user.PK]
            }
            this.bizPlaceList = await this._dsoCall(dso_bizplace_list, 'select', false)
            if (this.bizPlaceList.length > 0) {
                this.lstBizPlace = this.bizPlaceList[0].PK;
            };
        },
        onPrint() {},
        async getCompanyList() {
            const dso = {
                type: "list",
                selpro: "SYS_SEL_LIST_COMPANY",
                para: [this.user.PK]
            };
            const result = await this._dsoCall(dso, "select", false);
            if (result) {
                this.companyList = result;
            } else {
                this.companyList = [];
            }
        }
    }
}
</script>
