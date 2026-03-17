<template>
    <v-container >
        <v-row>
            <v-col cols="12">
                <v-card outlined tile v-resize="onResize">
                    <v-row class="mx-1 my-2">
                        <v-col cols="12" lg="3" class="px-1 py-1">
                            <BaseSelect :outlined="true"
                                        item-value="PK"
                                        item-text="TEXT"
                                        :label="$t('company')"
                                        :lstData="companyList"
                                        v-model="selectedCompany">
                            </BaseSelect>
                        </v-col>
                        <v-col cols="12" lg="6" class="px-1 py-1">
                            <BaseSelect :outlined="true"
                                        item-value="CODE"
                                        item-text="CODE_NM"
                                        :label="$t('terminal_list')"
                                        :lstData="terminalList"
                                        v-model="selectedTerminal">
                            </BaseSelect>
                        </v-col>

                        <v-col cols="12" lg="3" class="px-1 py-1">
                            <v-row class="px-3">
                                <v-spacer></v-spacer>
                                <v-tooltip top>
                                    <template v-slot:activator="{ on, attrs }">
                                        <div v-bind="attrs" v-on="on">
                                            <v-btn color="blue" small inset hide-details class="subtitle-1 white--text py-1" @click="onSearch()">
                                                <v-icon>mdi-magnify </v-icon>
                                            </v-btn>
                                        </div>
                                    </template>
                                    <span>{{$t('search')}}</span>
                                </v-tooltip>
                            </v-row>
                        </v-col>
                    </v-row>
                    <v-row class="mx-1 my-2">
                        <v-col cols="12" lg="3" class="px-1 py-1">
                            <v-row no-gutters>
                                <v-col cols="12" lg="6">
                                    <BaseDatePicker :label="$t('scan_from')" :outlined="true" v-model="selectedFromDate" today class="px-1  py-1" />
                                </v-col>
                                <v-col cols="12" lg="6">
                                    <BaseDatePicker :label="$t('scan_to')" :outlined="true" v-model="selectedToDate" today class="px-1  py-1" />
                                </v-col>
                            </v-row>
                        </v-col>
                        <v-col cols="12" lg="6" class="px-1 py-1">
                            <v-text-field clearable dense hide-details outlined :label="$t('name_id')" v-model="searchText" @keypress.enter="onSearch" class="py-1"></v-text-field>
                        </v-col>
                    </v-row>
                    <!--<v-row class="mx-1 my-2" align="center" justify="center" no-gutters>
                        <v-col cols="12" lg="9" class="px-1 py-1">
                        </v-col>
                        <v-col cols="12" lg="3" class="px-1 py-1">
                            <v-row class="px-4">
                                <span class="font-weight-medium success--text">{{ `${$t('success')}: ${recordSuccess} ` }}</span>
                                <v-spacer></v-spacer>
                                <span class="font-weight-medium red--text">{{ `${$t('error')}: ${recordError} ` }}</span>
                                <v-spacer></v-spacer>
                                <span class="font-weight-medium blue--text">{{ `${$t('total')}: ${records} ` }}</span>
                            </v-row>
                        </v-col>
                    </v-row>-->
                    <v-row class="mx-1 my-2">
                        <v-col cols="12" lg="12" class="px-1 py-1">
                            
                            <BaseGridView ref='idGridWG' :headertype="1"
                                          :editable="true" :multiselect='true'
                                          :height="limitHeight - 45 "
                                          :header="header1" :autocheckbox='false'
                                          :selectionmode="'checkbox'">
                            </BaseGridView>
                        </v-col>
                    </v-row>
                </v-card>

            </v-col>
        </v-row>
    </v-container>
</template>






<script>

    import HRBasicGrid from '@/components/part/10/controls/hr_grid.vue';


    export default {
        layout: 'default',
        middleware: 'user',

        components: {
            'hr-grid': HRBasicGrid,
        },

        data: () => ({
            actionProcess: '',
            companyList: [],
            branchList: [],
            accessGroupList: [],
            versionList: [],
            terminalList: [],

            selectedCompany: 'ALL',
            selectedBranch: null,
            selectedAccessGroup: null,
            selectedVersion: null,
            selectedTerminal: null,

            selectedFromDate: null,
            selectedToDate: null,

            searchText: "",
            header1: [],

            recordSuccess: 0,
            recordError: 0,
            records: 0,

        }),

        async created() {
            this.selectedCompany = this.user.TCO_COMPANY_PK;
            this.companyList = await this._getCompany();
        },
        computed:
        {
            user: function () {
                return this.$store.getters["auth/user"];
            },
            limitHeight() { return this.windowHeight - 210 },
        },

        watch:
        {
            selectedCompany(value) {
                if (value) {
                    this.onSearch();
                }
            },
        },
        mounted() {
            this.createHeader();
            this.prepareCommonData();
            this.getTerminal();
        },

        methods:
        {
            async getTerminal() {
                const dso = {
                    type: 'process',
                    updpro: 'HR_SEL_1070050_ter_nocache',
                    para: [this.selectedBranch, this.selectedAccessGroup, this.selectedVersion],
                }
                const result = await this._dsoCall(dso, 'process', false)
                if (result) {
                    this.terminalList = result;
                    try { this.selectedTerminal = result[0]["CODE"]; } catch { }

                }
            },

            async prepareCommonData() {
            },

            createHeader() {

                this.header1 =
                    [
                    { title: this.$t("organization"), field: "ORGANIZATION", editable: false, type: "", width: 200, cellclassname: this.cellClassName },
                    { title: this.$t("user_name"), field: "USER_NAME", editable: false, type: "", width: 200, cellclassname: this.cellClassName },
                    { title: this.$t("employee_id"), field: "EMPLOYEE_ID", editable: false, type: "", width: 100, cellclassname: this.cellClassName },
                    { title: this.$t("user_id"), field: "USER_ID", editable: false, type: "", width: 100, cellclassname: this.cellClassName },
                    { title: this.$t("terminal_id"), field: "TERMINAL_ID", editable: false, type: "", width: 100, cellclassname: this.cellClassName },
                    { title: this.$t("event"), field: "EVENT", editable: false, type: "", width: 100, cellclassname: this.cellClassName },
                    { title: this.$t("date"), field: "DATE", editable: false, type: "date", width: 100, cellclassname: this.cellClassName },
                    { title: this.$t("time"), field: "TIME", editable: false, type: "", width: 100, cellclassname: this.cellClassName },
                    ];
            },
            cellClassName(row, columnfield, value, rowdata) {
                //if (rowdata.STATUS == "1") {
                //    return "cellOn";
                //}
                //else {
                //    return "cellOff";
                //}
                //return this.cellClassStatus(rowdata);
            },

            async onSearch() {
                let pa = [this.selectedCompany,this.selectedTerminal, this.selectedFromDate, this.selectedToDate, this.searchText];
                const dso = {
                    type: 'grid',
                    selpro: 'HR_SEL_1070050_datalog_nocache',
                    para: pa
                };
                await this.$refs.idGridWG.onSearch(dso);

                ////count data
                //this.recordSuccess = 0;
                //this.recordError = 0;
                //let datas = this.$refs.idGridWG.getData();
                //datas.forEach(x => {
                //    if (x["USER_ID"] == -1 || x["USER_ID"] == 0) {
                //        this.recordError++;
                //    } else {
                //        this.recordSuccess++;
                //    }
                //});
                //this.records = this.recordSuccess + this.recordError;

            },

        }
    }
</script>
<style>
    .cellOff {
        background-color: #999966 !important;
    }

    .cellOn {
        background-color: #34eb64 !important;
    }
</style>