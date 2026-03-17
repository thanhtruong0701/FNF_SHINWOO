<template>
<v-container fluid class="pa-0">
    <v-row no-gutters>
        <v-col cols="12">
            <!-- Search Panel -->
            <v-row align="center" justify="center">
                <v-col cols="12">
                    <v-card outlined tile>
                        <v-container fluid class="pb-1">
                            <v-row dense align="center" justify="space-between">
                                <!-- Company -->
                                <v-col cols="3">
                                    <v-select cache-items clearable dense hide-details item-value="PK" item-text="TEXT" :label="$t('company', 'common')" :items="companyList" v-model="selectedCompany" @change="onChangeCompany"></v-select>
                                </v-col>
                                <v-col cols="3">
                                    <v-select dense hide-details :rules="validationRule.require" item-value="PK" item-text="TEXT" :label="$t('biz_place')" :items="bizPlaceList" v-model="lstBizPlace"></v-select>
                                </v-col>
                                <!-- Month -->
                                <v-col cols="2">
                                    <!-- <date-control type="months" @returnValue="selectedMonth = $event"></date-control> -->
                                    <BaseDatePicker :label="$t('monthfr')" default v-model="selectedMonth" month />
                                </v-col>
                                <v-col cols="2">
                                    <!-- <date-control type="months" @returnValue="selectedMonth = $event"></date-control> -->
                                    <BaseDatePicker :label="$t('monthto')" default v-model="selectedMonthTo" month />
                                </v-col>  
                                <!-- Buttons -->
                                <v-col cols="2" class="text-sm-right text-center">
                                    <v-btn icon tile :color="currentTheme" :disabled="isProcessing" @click="search">
                                        <v-icon>mdi-magnify</v-icon>
                                    </v-btn>
                                    <v-btn icon tile :color="currentTheme" :disabled="isProcessing" @click="processClosingEntry">
                                        <v-icon>mdi-cog</v-icon>
                                    </v-btn>
                                    <v-btn icon tile color="error" :disabled="isProcessing" @click="cancelClosingEntry">
                                        <v-icon>mdi-close-thick</v-icon>
                                    </v-btn>
                                </v-col>
                            </v-row>
                        </v-container>
                    </v-card>
                </v-col>
            </v-row>
            <!-- Data Table -->
            <v-row align="center" justify="center">
                <v-col cols="12" class="py-0">
                    <v-card outlined tile v-resize="onResize">
                        <DxDataGrid column-resizing-mode="widget" key-expr="PK" ref="closingEntryGrid" :allow-column-resizing="true" :column-auto-width="$vuetify.breakpoint.smAndDown" :columns="closingEntryHeaders" :data-source="closingEntryList" :height="limitHeight" :no-data-text="$t('no_data', 'common')" :paging="{ pageSize: closingEntryList.length }" :selection="{ mode: 'single' }" :show-borders="true" :show-column-lines="true" :show-row-lines="true">
                        </DxDataGrid>
                    </v-card>
                </v-col>
            </v-row>
        </v-col>
    </v-row>
</v-container>
</template>

<script>
export default {
    layout: 'default',
    middleware: 'user',

    components: {
        DateControl: () => import("@/components/control/DateControl")
    },

    data: () => ({
        companyList: [],
        selectedCompany: null,
        selectedMonth: '',
        slipStatus: '2',
        closingEntryList: [],
        bizPlaceList: [],
        lstBizPlace: "",
        selectedMonthTo:""
    }),

    async created() {
        const dso_company_list = {
            type: 'list',
            selpro: 'SYS_SEL_LIST_COMPANY',
            para: [this.user.PK]
        }
        this.companyList = await this._dsoCall(dso_company_list, 'select', false)
        this.selectedCompany = this.companyList[0].PK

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

    computed: {
        user() {
            return this.$store.getters["auth/user"]
        },
        limitHeight() {
            return this.windowHeight - 200
        },
        closingEntryHeaders() {
            return [{
                    dataField: "PK",
                    caption: this.$t('seq')
                },
                {
                    dataField: "VOUCHERNO",
                    caption: this.$t('voucher_no')
                },
                {
                    dataField: "VC_DATE",
                    caption: this.$t('trans_date')
                },
                {
                    caption: this.$t('trans_group'),
                    columns: [{
                            dataField: "TR_TYPE",
                            caption: this.$t('trans_type')
                        },
                        {
                            dataField: "TR_TPNM",
                            caption: this.$t('trans_name')
                        }
                    ]
                },
                {
                    caption: this.$t('acc_code'),
                    columns: [{
                            dataField: "DRACCT",
                            caption: this.$t('debit')
                        },
                        {
                            dataField: "CRACCT",
                            caption: this.$t('credit')
                        }
                    ]
                },
                {
                    dataField: "TR_AMT",
                    caption: this.$t('amount'),
                    alignment: "right"
                }
            ]
        }
    },

    methods: {
        async search() {
            const params = this._formatNullValuesToEmpty([this.selectedCompany, this.selectedMonth, this.selectedMonthTo, this.slipStatus, this.lstBizPlace])
            const dso = {
                type: "grid",
                selpro: "AC_SEL_6040050_CLOSING_ENTRY",
                para: params
            }
            const result = await this._dsoCall(dso, 'select', false)
            this.closingEntryList = result ? result : []
            this.$refs.closingEntryGrid.instance.clearSelection()
        },

        processClosingEntry() {
            this.isProcessing = true
            this.$axios.$post("dso/callproc", {
                    proc: "AC_PRO_6040050_CLOSING_ENTRY",
                    para: [this.selectedMonth, this.selectedMonthTo, this.selectedCompany, this.user.TCO_ORG_PK, this.slipStatus, this.user.USER_ID, this.lstBizPlace]
                })
                .then((res) => {
                    if (res.data) {
                        this.showNotification("success", this.$t("process_success", "common"), "")
                        this.search()
                    } else {
                        this.showNotification("danger", this.$t("process_fail", "common"), res.message, 10000)
                    }
                })
                .catch((e) => {
                    this.showNotification("danger", this.$t("error_occurs", "common"), e.message, 10000)
                })
                .finally(() => {
                    this.isProcessing = false
                })
        },

        cancelClosingEntry() {
            this.isProcessing = true
            this.$axios.$post("dso/callproc", {
                    proc: "AC_PRO_6040050_CANCEL",
                    para: [this.selectedMonth,this.selectedMonthTo, this.selectedCompany, this.user.TCO_ORG_PK, this.slipStatus, this.user.PK, this.lstBizPlace]
                })
                .then((res) => {
                    if (res.data) {
                        this.showNotification("success", this.$t("cancel_success", "common"), "")
                        this.search()
                    } else {
                        this.showNotification("danger", this.$t("cancel_fail", "common"), res.message, 10000)
                    }
                })
                .catch((e) => {
                    this.showNotification("danger", this.$t("error_occurs", "common"), e.message, 10000)
                })
                .finally(() => {
                    this.isProcessing = false
                })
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
    }
}
</script>
