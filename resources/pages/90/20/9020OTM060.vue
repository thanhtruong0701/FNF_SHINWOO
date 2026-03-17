<template>
<v-container fluid class="pa-0" v-resize="onResize">
    <v-row no-gutters>
        <v-col cols="12">
            <!-- Search Panel -->
            <v-row align="center" justify="center">
                <v-col cols="12">
                    <v-card tile>
                        <v-container fluid class="py-1">
                            <v-row dense align="center" justify="space-between">
                                <!-- Company -->
                                <v-col cols="3">
                                    <v-select cache-items clearable dense hide-details item-value="PK" item-text="TEXT" :label="$t('company')" :items="companyList" v-model="lstCompany" @change="onSearch"></v-select>
                                </v-col>
                                <v-col cols="2">
                                    <v-select dense cache-items hide-details item-value="PK" item-text="TEXT" :label="$t('machine_list')" :items="machineList" v-model="lstMachine"></v-select>
                                </v-col>
                                <v-col cols="2">
                                    <b>{{$t('total_machines') +": "+ totalRow}}</b>
                                </v-col>
                                <!-- Buttons -->
                                <v-col cols="1" class="text-sm-right text-center">
                                    <v-btn icon tile :color="currentTheme" :disabled="isProcessing" @click="onSearch">
                                        <v-icon>mdi-magnify</v-icon>
                                    </v-btn>
                                </v-col>
                            </v-row>
                        </v-container>
                    </v-card>
                </v-col>
            </v-row>
            <!-- Tabs & Tab Contents -->
            <v-row no-gutters align="center" justify="start" class="mb-2">
                <v-col cols="12">
                    <DataGridView ref="gridSearch" @onRowPrepared="onRowPrepared" @rowCount="onRowCount" :header="[
                                {dataField: 'CODE',caption: this.$t('machine_no'),},
                                {dataField: 'NAME', caption: this.$t('machine_name')},
                                {dataField: 'STATUS',caption: this.$t('status') },
                                {dataField: 'LAST_CONNECTED', caption: this.$t('last_checked'), },
                                {dataField: 'IP_ADDRESS', caption: this.$t('ip_address'), },
                                {dataField: 'PORT', caption: this.$t('port') ,},
                                {dataField: 'LAST_RECEIVED_DATA',    caption: this.$t('last_received_data'),width:200,},
                                ]" sel_procedure="lg_sel_modbus_entry_status_nocache" select_mode="Single" :auto_load="false" :filter_paras="[
                      this.lstCompany,
                      this.lstMachine,
                    ]" :is_allow_paste="false" :max_height="limitHeight" />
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

    data: () => ({
        companyList: [],
        lstCompany: null,
        machineList: [],
        lstMachine: '',
        totalRow: 0,
    }),
    created() {
        this.getListCodes()
    },
    watch: {
        lstMachine(val) {
            this.onSearch()
        }
    },
    computed: {
        user() {
            return this.$store.getters["auth/user"]
        },
        limitHeight() {
            if (this.$vuetify.breakpoint.smAndUp) {
                return this.windowHeight - 180
            }
        }, // this.windowHeight 570},    
    },

    methods: {
        onRowPrepared(e) {
            if (e.data.STATUS === "DEVICE_AVAILABLE" && e.data.DURATION < 1) {
                e.rowElement.style.backgroundColor = "#00ff00";
            } else if (e.data.STATUS === "DEVICE_NOT_AVAILABLE") {
                e.rowElement.style.backgroundColor = "#ff4000";
            }else if (e.data.STATUS === "DEVICE_STOPPED") {
                e.rowElement.style.backgroundColor = "#ffff00";
            }else {
                e.rowElement.style.backgroundColor = "#ffff00";
            }
        },
        onRowCount(p_rows) {
            this.totalRow = p_rows
        },
        async getListCodes() {
            const dso_company_list = {
                type: 'list',
                selpro: 'SYS_SEL_LIST_COMPANY',
                para: [this.user.PK]
            }
            this.companyList = await this._dsoCall(dso_company_list, 'select', false)
            this.lstCompany = this.companyList[0].PK

            const dso_bizplace_list = {
                type: 'list',
                selpro: 'SYS_SEL_MACHINE',
                para: [this.lstCompany]
            }
            this.machineList = await this._dsoCall(dso_bizplace_list, 'select', false)
            this.machineList.unshift({
                PK: 0,
                TEXT: 'all_machine'
            })
            this.lstMachine = this.machineList[0].PK

        },
        onSearch() {
            this.$refs.gridSearch.loadData();
            const that=this;
            setInterval(function () {
                that.$refs.gridSearch.loadData();
            }, 1000 * 60); //1 minute
        },
    },
}
</script>
