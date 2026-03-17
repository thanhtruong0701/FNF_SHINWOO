<template>
<v-container fluid class="px-0 pt-0" v-resize="onResize">>
    <v-row>
        <v-col cols="12">
            <v-card>
                <v-container fluid>
                    <v-row dense>
                        <v-col cols="2">
                            <BaseSelect :label="$t('company')" v-model="selectedCompany" :lstData="companyList" item-text="TEXT" item-value="PK" />
                        </v-col>
                        <v-col cols="2" v-show="false">
                            <BaseSelect :label="$t('biz_place')" v-model="selectedBizplace" :lstData="bizplaceList" item-text="TEXT" item-value="PK" />
                        </v-col>
                        <v-col cols="2">
                            <BaseInput ref="txtPartnerID" :label="$t('partner')" v-model="txtPartnerID" @dblClick="openPartnerDialog">
                                <template v-slot:append>
                                    <v-tooltip bottom>
                                        <template v-slot:activator="{ on }">
                                            <v-icon v-on="on" :color="currentTheme" @click="openPartnerDialog">mdi-window-restore</v-icon>
                                        </template>
                                    </v-tooltip>
                                    <v-tooltip bottom>
                                        <template v-slot:activator="{ on }">
                                            <v-icon v-on="on" :color="currentTheme" @click="txtPartnerID='',txtPartnerName='',txtPartnerPK=''">mdi-eraser</v-icon>
                                        </template>
                                    </v-tooltip>
                                </template>
                            </BaseInput>
                        </v-col>
                        <v-col cols="3">
                            <GwRadioGroup slot="8" row :items="typedateList" v-model="type_date" />
                            <!-- <BaseSelect :label="$t('type_date')" v-model="type_date" :lstData="typedateList" item-text="NAME" item-value="CODE" title="ACAAP01 Common code" /> -->
                        </v-col>
                        <v-col cols="1">
                            <BaseDatePicker start :label="$t('month_fr')" v-model="Month_fr" month />
                        </v-col>
                        <v-col cols="1">
                            <BaseDatePicker today :label="$t('month_to')" v-model="Month_to" month />
                        </v-col>
                        <v-spacer></v-spacer>
                        <div class="d-flex">
                            <BaseButton icon_type="search" :btn_text="$t('search')" @onclick="onSearch" :disabled="isProcessing" />
                            <BaseButton icon_type="excel" :btn_text="$t('excel')" @onclick="onExportExcel" :disabled="isProcessing" />
                        </div>
                    </v-row>
                    <partner-dialog ref="partnerDialog" @callBackData="mappingPartner"></partner-dialog>
                </v-container>
            </v-card>
        </v-col>
    </v-row>

    <v-row align="center">
        <v-col cols="12">
            <DataGridView ref="grid_RATE" :max_height="limitHeight" :header="grdHeader" select_mode="Single" sel_procedure="ac_sel_6050097_1" :filter_paras="[selectedCompany, txtPartnerID, Month_fr, Month_to, type_date, selectedBizplace]" />

            <!-- 
                <DxDataGrid ref="grid_RATE" column-resizing-mode="widget" :allow-column-resizing="true" :data-source="dataList" :height="limitHeight" :show-borders="true" :show-row-lines="true" :loadPanel="{
              enabled: true,
              text: $t('is_loading', 'common')
            }" @row-updated="onCellChanged" @selection-changed="onSelectionChanged" :columns="grdHeader">
                    <DxPaging :page-size="dataList.length" />
                    <DxKeyboardNavigation :edit-on-key-press="true" />
                    <DxSelection mode="single" v-if="true" />
                </DxDataGrid> -->

        </v-col>
    </v-row>
</v-container>
</template>

<script>
export default {
    layout: "default",
    middleware: "user",
    /*--------------- components ------------------------------*/
    components: {
        partnerDialog: () => import("@/components/dialog/PartnerDialog"),
        DateControl: () => import("@/components/control/DateControl")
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

        dataList: [],
        selectList: [],
        beforeDataUpdate: [],
        // typedateList: [],
        type_date: "AP_STOCK",
        selectedBizplace: "",
        bizplaceList: [],
    }),

    /*--------------- created ------------------------------*/
    created() {
        this.selectedCompany = this.user.TCO_COMPANY_PK;
        this.getCompanyList();
    },

    /*--------------- computed ------------------------------*/

    computed: {
        typedateList() {
            return [{
                    value: "AP_STOCK",
                    text: this.$t('settlement')
                },
                {
                    value: "IN_STOCK",
                    text: this.$t('occurrence')
                },
                {
                    value: "AP_TRANS",
                    text: this.$t('trans_date')
                }
            ]
        },
        user: function () {
            return this.$store.getters["auth/user"];
        },
        limitHeight() {
            return this.windowHeight - 220;
        },
        grdHeader() {
            const self = this;
            const head1 = [{
                    dataField: "YYYYMM",
                    caption: this.$t("yyyymm"),

                },

                {
                    dataField: "THIS_AP_AMT",
                    caption: this.$t("this_ap_amt"),
                    dataType: "number",
                    formatFloat: 0,
                    summaryType: "sum",
                },
                {
                    dataField: "THIS_VAT_IN_AMT",
                    caption: this.$t("this_vat_in_amt"),
                    dataType: "number",
                    formatFloat: 0,
                    summaryType: "sum",
                },
                {
                    dataField: "TT_AMT",
                    caption: this.$t("tt_amt"),
                    dataType: "number",
                    formatFloat: 0,
                    summaryType: "sum",
                }

            ];
            return head1;
        }
    },

    /*--------------- watch ------------------------------*/

    watch: {
        selectedCompany(value) {
            if (value && this.isProcess == false) {
                this.isProcess = true;
                this.getbizplaceList();
            }
        },
        txtPartnerName(val) {
            if (!val) {
                this.txtPartnerID = '';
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
            this.typedateList = await this._getCommonCode("ACAAP01", this.selectedCompany)
        },
        async getbizplaceList() {
            const dso = {
                type: 'list',
                selpro: 'SYS_SEL_BIZ_PLACE_V3',
                para: [this.selectedCompany, this.user.PK]
            };

            this.bizplaceList = await this._dsoCall(dso, "select", false);
        },

        /*-------Search ---------------*/
        async onSearch() {
            this.$refs.grid_RATE.loadData();
            // const dso = {
            //     type: "grid",
            //     selpro: "ac_sel_6050097_1",
            //     para: [
            //         this.selectedCompany,
            //         this.Month_fr,
            //         this.Month_to,
            //         this.txtPartnerID,
            //     ]
            // };
            // const res = await this._dsoCall(dso, "select", false);
            // if (res) {
            //     this.dataList = res;
            // }
        },
        /*-------openPartnerDialog ---------------*/
        openPartnerDialog() {
            this.$refs.partnerDialog.dialogIsShow = true;
        },
        /*-------mappingPartner ---------------*/
        mappingPartner(item) {
            this.txtPartnerID = item.PARTNER_ID;
            this.txtPartnerName = item.PARTNER_ID + " - " + item.PARTNER_NAME;
            this.txtPartnerPK = item.PK;
        },
        /*-------onExportExcel ---------------*/
        async onExportExcel() {
            try {

                const data_seach = [
                    this.selectedCompany,
                    this.Month_fr,
                    this.Month_to,
                    this.txtPartnerID,
                ];
                this.processingDialog = true;
                const res = await this.$axios.$get("/report/rpt6050097/report1", {
                    responseType: "blob",
                    params: {
                        proc: "ac_sel_6050097_1",
                        para: data_seach
                    }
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
                    let blob = new Blob([res], {
                        type: "application/vnd.openxmlformats-officedocument.spreadsheetml.sheet"
                    });
                    let url = window.URL.createObjectURL(blob);
                    //console.log(url)
                    window.open(url);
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
    }
};
</script>
