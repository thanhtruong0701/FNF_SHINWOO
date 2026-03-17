<template>
<v-container fluid class="pa-1" v-resize="onResize">
    <v-row dense class="pt-1">
        <v-col cols="12">
            <v-card>
                <v-row dense>
                    <v-spacer />
                    <div class="d-flex">
                        <BaseButton icon_type="search" :btn_text="$t('search')" :disabled="isProcessing" @onclick="onSearch" />
                        <BaseButton icon_type="approve" :btn_text="$t('approve')" :disabled="btnApprove || isProcessing" @onclick="onApprove" />
                        <BaseButton icon_type="approve" :btn_text="$t('approve_month')" :disabled="!btnApproveMonth || isProcessing" @onclick="onApproveMonth" />
                    </div>
                </v-row>
                <v-row dense class="pa-1">
                    <v-col cols="2">
                        <BaseSelect :label="$t('company')" v-model="selectedCompany" :lstData="companyList" item-text="TEXT" item-value="PK" @change="onChangeCompany" acntoutline />
                    </v-col>
                     <v-col cols="3">
                        <BaseSelect :label="$t('biz_place')" v-model="lstBizPlace" :lstData="bizPlaceList" item-text="TEXT" item-value="PK" acntoutline />
                    </v-col>
                    <v-col cols="1">
                        <BaseDatePicker default :label="$t('approve_date')" v-model="approve_date" acntoutline />
                    </v-col>
                    <v-col cols="1">
                        <BaseSelect :label="$t('approve_type')" mandatory ref="lstApproveType" v-model="selectedApproveType" :lstData="approveTypeList" item-text="NAME" item-value="CODE" @change="onChangeCompany" acntoutline />
                    </v-col>
                    <v-col cols="2">
                        <BaseInput :label="$t('voucher_no')" v-model="txtVoucherNo" @keyPressEnter="onSearch" acntoutline />
                    </v-col>
                    <v-col cols="2">
                        <BaseInput :label="$t('seq')" v-model="txtSeq" @keyPressEnter="onSearch" acntoutline />
                    </v-col>
                    <v-col cols="1" align-self="end">
                        <BaseCheckbox v-model="combine" :label="$t('combine')" true-value="Y" false-value="N" />
                    </v-col>
                </v-row>
                <v-row dense class="pl-1 pr-1"> 
                    <v-col cols="1">
                        <BaseDatePicker start :label="$t('from')" v-model="from_date" acntoutline />
                    </v-col>
                    <v-col cols="1">
                        <BaseDatePicker default :label="$t('to')" v-model="to_date" acntoutline />
                    </v-col>
                    <v-col cols="2">
                        <BaseSelect :label="$t('status')" v-model="selectedStatus" :lstData="statusList" item-text="NAME" item-value="CODE" acntoutline />
                    </v-col>
                    <v-col cols="2">
                        <BaseSelect :label="$t('voucher_type')" v-model="selectedVoucherType" :lstData="voucherTypeList" item-text="NAME" item-value="CODE" acntoutline />
                    </v-col>
                    <v-col cols="2">
                        <BaseSelect :label="$t('transaction_type')" v-model="selectedTransType" :lstData="transTypeList" item-text="NAME" item-value="CODE" acntoutline />
                    </v-col>
                    <v-col cols="1">
                        <BaseDatePicker :label="$t('approve_month')" v-model="month" month default acntoutline />
                    </v-col>
                    <v-col cols="3" class="pr-10">
                        <BaseInput  :label="$t('partner_id')" :placeholder="$t('doubleclick_to_get_data')" v-model="txtPartnerName" @dblClick="openPartnerDialog">
                            <template v-slot:append>
                                <v-tooltip bottom>
                                <template v-slot:activator="{ on }">
                                    <v-icon v-on="on" :color="currentTheme" @click="openPartnerDialog">mdi-window-restore</v-icon>
                                </template>
                                <span>{{ $t('show_account') }}</span>
                                </v-tooltip>
                                <v-tooltip bottom>
                                <template v-slot:activator="{ on }">
                                    <v-icon v-on="on" :color="currentTheme" @click="TCO_BUSPARTNER_PK = '', txtPartnerID = '', txtPartnerName = '' ">mdi-eraser</v-icon>
                                </template>
                                <span>{{ $t('reset') }}</span>
                                </v-tooltip>
                            </template>
                        </BaseInput>
                    </v-col>
                </v-row>
            </v-card>
            <!-- Table -->
            <v-row dense class="pa-1">
                <v-col cols="12" class="py-0">
                    <DataGridView ref="dataList"  :filterRow="true" :max_height="limitHeight" select_mode="Multiple" :header="defaultHeader" @cellDblClick="selectInquiryRow" @onSelectionChanged="onSelectionChanged" sel_procedure="ac_sel_6030030_approve" :filter_paras="[  selectedCompany,from_date,to_date,selectedTransType,selectedVoucherType,selectedStatus,txtVoucherNo,txtSeq,lstBizPlace,TCO_BUSPARTNER_PK ]" />

                    <!-- <DxDataGrid column-resizing-mode="widget" key-expr="PK" :allow-column-resizing="true" 
                    :column-auto-width="$vuetify.breakpoint.smAndDown" 
                    :data-source="dataList" :height="limitHeight" 
                    :show-borders="true" :show-column-lines="true" 
                    :show-row-lines="true"
                     @selection-changed="onSelectionChanged" 
                     :columns="defaultHeader"
                      :onRowDblClick="selectInquiryRow">
                        <DxPaging :page-size="dataList.length" />
                        <DxSelection mode="multiple" v-if="true" />
                    </DxDataGrid> -->
                </v-col>
            </v-row>
        </v-col>
    </v-row>
    <confirm-dialog ref="refConfirmDialog" @onConfirm="callbackConfirm"></confirm-dialog>
    <account-slip-dialog ref="accountSlipDialog" :seqArray="seqArray" :currentSeq="currentSeq" />
    <partner-dialog ref="partnerDialog"   @callBackData="mappingPartner" :companyPK="sel_Company" :AcntType="true"/> 
</v-container>
</template>

<script>
  import PartnerDialog   from "@/components/dialog/PartnerDialog";
export default {
    layout: "default",
    middleware: "user",

    components: {
        AccountSlipDialog: () => import("@/components/dialog/AccountSlipDialog"),
        datePicker: () => import("@/components/control/DatePicker"),
        ConfirmDialog: () => import("@/components/dialog/ConfirmDialog"),
        PartnerDialog
    },
    data: () => ({
        action: "",
        month: "",
        selectedRowsDatas: [],
        combine: "N",
        statusList: [],
        selectedCompany: "",
        companyList: [],
        selectedStatus: "2", //confirm
        txtSeq: "",
        multiSelectMode: false,
        dataList: [],
        txtVoucherNo: "",
        defaultHeader: [],
        voucherTypeList: [],
        selectedVoucherType: "%",
        from_date: "",
        to_date: "",
        approve_date: "",
        transTypeList: [],
        selectedTransType: "%",
        approveTypeList: [],
        selectedApproveType: "N",
        seqArray: [],
        currentSeq: null,
        btnApprove: false,
        btnApproveMonth: false,
        bizPlaceList: [],
        lstBizPlace: "",
        txtPartnerID: "",
        txtPartnerName: "",
        TCO_BUSPARTNER_PK: "",
    }),

    watch: {
        txtPartnerID(val) {
            if (!val) {
                this.txtPartnerPK = "";
                this.txtPartnerName = "";
            }
        },
        txtAccountCode(val) {
            if (!val) {
                this.txtAccountPK = "";
                this.txtAccountName = "";
            }
        },
        selectedCurrency() {
            this.onSearch();
        },
        selectedReportType() {
            this.onSearch();
        },
        selectedStatus() {
            this.onSearch();
        },
        _waitingChangeLang: function (value) {
            if (!value) {
                this.BuildHeader();
            }
        },
        selectedAmtType() {
            this.BuildHeader();
        },
        selectedInquiryType() {
            this.BuildHeader();
            this.onSearch();
        }
    },
    async created() {
        //this.selectedCompany = this.user.TCO_COMPANY_PK;
        this.getCompanyList();
        const commoncode = await this._getCommonCode2(
            ["ACBG0010", "EACAB030", "ACBG0130"],
            this.selectedCompany
        );
        this.statusList = commoncode[0];
        this.statusList.push({
            CODE: "%",
            NAME: this.$t("all")
        });
        this.approveTypeList = commoncode[1];
        this.voucherTypeList = commoncode[2];
        this.voucherTypeList.push({
            CODE: "%",
            NAME: this.$t("all")
        });
        this.transTypeList = await this._getTransTypeList(this.selectedCompany);
        this.transTypeList.push({
            CODE: "%",
            NAME: this.$t("all")
        });
        this.BuildHeader();
    },
    computed: {
        limitHeight() {
            return Math.floor(this.formContainerHeight * 0.85);
        },
        user() {
            return this.$store.getters["auth/user"];
        }
    },

    methods: {
        async callbackConfirm() {
            if (this.action == "approve") {
                let pk = "";
                this.selectedRowsDatas.forEach(e => {
                    pk += e.PK + ",";
                });
                if (pk.length > 0) {
                    const dso = {
                        type: "process",
                        updpro: "ac_pro_6030030_approve",
                        para: [
                            this.selectedCompany,
                            pk,
                            this.selectedRowsDatas.length,
                            "0",
                            this.selectedApproveType,
                            this.approve_date,
                            this.combine
                        ]
                    };
                    const result = await this._dsoCall(dso, "update", false);
                    if (result) {
                        this.onSearch();
                        //this.dataList = result;
                    }
                }
            } else {
                const dso = {
                    type: "process",
                    updpro: "ac_pro_reorder_approve_month",
                    para: [this.selectedCompany, this.month]
                };
                const result = await this._dsoCall(dso, "update", false);
                if (result != undefined && result[0].STATUS) {
                    this.showNotification(
                        "success",
                        this.$t(result[0].STATUS),
                        "",
                        5000
                    );
                }
            }
        },
        onSelectionChanged({
            selectedRowsData
        }) {
            this.selectedRowsDatas = selectedRowsData;
            // console.log('vng-154-dvg^_^: > file: 6030030.vue > line 247 > this.selectedRowsDatas ', this.selectedRowsDatas );
        },
        openPartnerDialog() {
            this.$refs.partnerDialog.dialogIsShow = true;
        },
        mappingPartner(item) {
            console.log(item);
            this.txtPartnerID = item.PARTNER_ID;
            this.txtPartnerName = item.PARTNER_ID + ' - '  + item.PARTNER_NAME;
            this.TCO_BUSPARTNER_PK = item.PK;
        },
        BuildHeader() {
            let head1 = [];
            const self = this;
            head1 = [{
                    dataField: "ROWN",
                    caption: this.$t("row"),
                    width: "50"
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
                    dataField: "APPROVE_NO",
                    caption: this.$t("approve_no"),
                    width: "100",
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
                       } */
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
        onRowPrepared(e) {
            if (e.rowType == "data") {
                e.rowElement.style.backgroundColor = e.data.COLOR_CD;
            }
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
            this.changeButton();
            this.$refs.dataList.loadData();
            // const dso = {
            //     type: "grid",
            //     selpro: "ac_sel_6030030_approve",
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
        changeButton() {
            if (this.selectedStatus === '2') {
                this.btnApprove = false;
                this.btnApproveMonth = false;

            } else {
                this.btnApprove = true;
                this.btnApproveMonth = true;
            }
        },
        selectInquiryRow({
            rowType,
            data
        }) {
            if (rowType === "data") {
                this.currentSeq = data.PK
                this.seqArray = this.$refs.dataList.getDataSource().map(x => x.PK)
                this.$refs.accountSlipDialog.dialogIsShow = true
            }
        },
        onApprove() {
            if (this.selectedRowsDatas.length == 0) {
                return this.showNotification(
                    "warning",
                    this.$t("please_select_data_to_approve"),
                    "",
                    5000
                );
            }
            if (!this.selectedApproveType) {
                this.$refs.lstApproveType.focus();
                return this.showNotification(
                    "warning",
                    this.$t("please_select_approve_type"),
                    "",
                    5000
                );
            }
            this.action = "approve";
            this.$refs.refConfirmDialog.showConfirm(
                this.$t("do_you_want_to_approve_slip")
            );
        },
        onApproveMonth() {
            this.action = "approve-month";
            this.$refs.refConfirmDialog.showConfirm(
                `${this.$t("do_you_want_to_approve_all_slip_this_month")} ${
          this.month
        }`
            );
        }
    }
};
</script>
