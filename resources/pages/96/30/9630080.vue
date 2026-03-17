<template>
    <v-container fluid class="mt-3 px-0 py-0">
        <v-card>
            <v-row dense class="mx-3 mb-3 py-3">
                <v-col md="1" sm="6">
                    <DatePicker dense hide-details :label="$t('from_plan_date')" :defaultType="'startOfMonth'"
                        :isClearable="true" @returnValue="modelVal.dtFromPlan = $event" :disabled="isProcessing">
                    </DatePicker>
                </v-col>
                <v-col md="1" sm="6">
                    <DatePicker dense hide-details :label="$t('to_plan_date')" :defaultType="'today'"
                        :isClearable="true" @returnValue="modelVal.dtToPlan = $event" :disabled="isProcessing">
                    </DatePicker>
                </v-col>
                <v-col md="1" sm="6">
                    <DatePicker dense hide-details :label="$t('from_result_date')" :defaultType="'null'"
                        :isClearable="true" @returnValue="modelVal.dtFromResult = $event" :disabled="isProcessing">
                    </DatePicker>
                </v-col>
                <v-col md="1" sm="6">
                    <DatePicker dense hide-details :label="$t('to_result_date')" :defaultType="'null'"
                        :isClearable="true" @returnValue="modelVal.dtToResult = $event" :disabled="isProcessing">
                    </DatePicker>
                </v-col>
                <v-col md="2" sm="12">
                    <v-select dense hide-details :label="$t('type')" item-value="CODEKEY" item-text="CODEDESC"
                        :items="dataList.typeSearchList" v-model="modelVal.lstType" :disabled="isProcessing"></v-select>
                </v-col>
                <v-col md="2" sm="12">
                    <v-select dense hide-details :label="$t('object')" item-value="CODEKEY" item-text="CODEDESC"
                        :items="dataList.objSearchList" v-model="modelVal.lstObj" :disabled="isProcessing">
                    </v-select>
                </v-col>
                <v-col md="2" sm="12">
                    <v-select dense hide-details :label="$t('schedule')" item-value="CODEKEY"
                        item-text="CODEDESC" :items="dataList.scheduleSearchList" v-model="modelVal.lstSchedule"
                        :disabled="isProcessing"></v-select>
                </v-col>
                <v-col md="2" sm="12" class="text-center">
                    <v-tooltip bottom>
                        <template v-slot:activator="{ on }">
                            <v-btn dense icon tile :color="currentTheme" :disabled="isProcessing"
                                @click="onClick('search')" v-on="on">
                                <v-icon>mdi-magnify</v-icon>
                            </v-btn>
                        </template>
                        <span>{{ $t("search") }}</span>
                    </v-tooltip>
                    <v-tooltip bottom>
                        <template v-slot:activator="{ on }">
                            <v-btn dense icon tile color="error" :disabled="isProcessing" @click="onClick('delete')"
                                v-on="on">
                                <v-icon>mdi-delete</v-icon>
                            </v-btn>
                        </template>
                        <span>{{ $t("delete") }}</span>
                    </v-tooltip>
                    <v-tooltip bottom>
                        <template v-slot:activator="{ on }">
                            <v-btn dense icon tile color="primary" :disabled="isProcessing" @click="onClick('save')"
                                v-on="on">
                                <v-icon>mdi-content-save</v-icon>
                            </v-btn>
                        </template>
                        <span>{{ $t("save") }}</span>
                    </v-tooltip>
                </v-col>
            </v-row>
        </v-card>
        <v-card>
            <v-row dense class="mx-3 mb-3 py-3">
                <v-col md="2" sm="12" class="pr-5">
                    <v-row justify="space-between" no-gutters>
                        <v-col md="10">
                            <v-select dense hide-details :label="$t('type')" item-value="CODEKEY"
                                item-text="CODEDESC" :items="dataList.typeSetList" v-model="modelVal.lstTypeSet"
                                :disabled="isProcessing"></v-select>
                        </v-col>
                        <v-col md="2">
                            <v-tooltip bottom>
                                <template v-slot:activator="{ on }">
                                    <v-btn dense icon tile color="success" :disabled="isProcessing"
                                        @click="onClick('setType')" v-on="on">
                                        <v-icon>mdi-arrow-down-bold-circle</v-icon>
                                    </v-btn>
                                </template>
                                <span>{{ $t("set_type") }}</span>
                            </v-tooltip>
                        </v-col>
                    </v-row>
                </v-col>
                <v-col md="2" sm="12" class="pr-5">
                    <v-row justify="space-between" no-gutters>
                        <v-col md="10">
                            <v-select dense hide-details :label="$t('object')" item-value="CODEKEY"
                                item-text="CODEDESC" :items="dataList.objSetList" v-model="modelVal.lstObjSet"
                                :disabled="isProcessing"></v-select>
                        </v-col>
                        <v-col md="2">
                            <v-tooltip bottom>
                                <template v-slot:activator="{ on }">
                                    <v-btn dense icon tile color="success" :disabled="isProcessing"
                                        @click="onClick('setObj')" v-on="on">
                                        <v-icon>mdi-arrow-down-bold-circle</v-icon>
                                    </v-btn>
                                </template>
                                <span>{{ $t("set_obj") }}</span>
                            </v-tooltip>
                        </v-col>
                    </v-row>
                </v-col>
                <v-col md="2" sm="12" class="pr-5">
                    <v-row justify="space-between" no-gutters>
                        <v-col md="10">
                            <v-select dense hide-details :label="$t('schedule')" item-value="CODEKEY"
                                item-text="CODEDESC" :items="dataList.scheduleSetList" v-model="modelVal.lstScheduleSet"
                                :disabled="isProcessing"></v-select>
                        </v-col>
                        <v-col md="2">
                            <v-tooltip bottom>
                                <template v-slot:activator="{ on }">
                                    <v-btn dense icon tile color="success" :disabled="isProcessing"
                                        @click="onClick('setSchedule')" v-on="on">
                                        <v-icon>mdi-arrow-down-bold-circle</v-icon>
                                    </v-btn>
                                </template>
                                <span>{{ $t("set_schedule") }}</span>
                            </v-tooltip>
                        </v-col>
                    </v-row>
                </v-col>
                <v-col md="3" sm="12" class="py-1">
                    <v-row dense>
                        <v-col md="6" sm="6" class="pr-5">
                            <v-row justify="space-between" no-gutters>
                                <v-col md="10">
                                    <DatePicker dense hide-details :label="$t('plan_date')"
                                        :defaultType="'today'" @returnValue="modelVal.dtPlanSet = $event"
                                        :disabled="isProcessing">
                                    </DatePicker>
                                </v-col>
                                <v-col md="2">
                                    <v-tooltip bottom>
                                        <template v-slot:activator="{ on }">
                                            <v-btn dense icon tile color="success" :disabled="isProcessing"
                                                @click="onClick('setPlan')" v-on="on">
                                                <v-icon>mdi-arrow-down-bold-circle</v-icon>
                                            </v-btn>
                                        </template>
                                        <span>{{ $t("set_plan") }}</span>
                                    </v-tooltip>
                                </v-col>
                            </v-row>
                        </v-col>
                        <v-col md="6" sm="6" class="pr-5">
                            <v-row justify="space-between" no-gutters>
                                <v-col md="10">
                                    <DatePicker dense hide-details :label="$t('result_date')"
                                        :defaultType="'today'" :isClearable="true"
                                        @returnValue="modelVal.dtResultSet = $event" :disabled="isProcessing">
                                    </DatePicker>
                                </v-col>
                                <v-col md="2">
                                    <v-tooltip bottom>
                                        <template v-slot:activator="{ on }">
                                            <v-btn dense icon tile color="success" :disabled="isProcessing"
                                                @click="onClick('setResult')" v-on="on">
                                                <v-icon>mdi-arrow-down-bold-circle</v-icon>
                                            </v-btn>
                                        </template>
                                        <span>{{ $t("set_result") }}</span>
                                    </v-tooltip>
                                </v-col>
                            </v-row>
                        </v-col>
                    </v-row>
                </v-col>
                <v-col md="2" sm="12" class="pr-5">
                    <v-row justify="space-between" no-gutters>
                        <v-col md="10">
                            <v-text-field dense hide-details clearable :disabled="isProcessing"
                                :label="$t('remark')" v-model="modelVal.txtDescription">
                            </v-text-field>
                        </v-col>
                        <v-col md="2">
                            <v-tooltip bottom>
                                <template v-slot:activator="{ on }">
                                    <v-btn dense icon tile color="success" :disabled="isProcessing"
                                        @click="onClick('setRemark')" v-on="on">
                                        <v-icon>mdi-arrow-down-bold-circle</v-icon>
                                    </v-btn>
                                </template>
                                <span>{{ $t("set_remark") }}</span>
                            </v-tooltip>
                        </v-col>
                    </v-row>
                </v-col>
                <v-col md="1" sm="12" class="text-center">
                    <v-btn class="btn" tile dark color="success" @click="onClick('setRow')">
                        <v-icon>mdi-plus-circle</v-icon>
                    </v-btn>
                </v-col>
            </v-row>
        </v-card>
        <v-row dense>
            <v-col md="12" sm="12">
                <DataGridView column-resizing-mode="widget" ref="dataGrid" :auto_load="false" select_mode="Multiple"
                    :max_height="this.windowHeight + 660" :header="this.dataList.headerGrid"
                    @cellDblClick="onCellDbClick" sel_procedure="LG_SEL_9630080" upd_procedure="LG_UPD_9630080"
                    :filter_paras="[
            this.modelVal.dtFromPlan,
            this.modelVal.dtToPlan,
            this.modelVal.dtFromResult,
            this.modelVal.dtToResult,
            this.modelVal.lstType,
            this.modelVal.lstObj,
            this.modelVal.lstSchedule,
          ]" :update_paras="[
            'PK',
            'PLAN_TYPE',
            'PLAN_OBJ',
            'PLAN_SCHEDULE',
            'PLAN_DT',
            'RESULT_DT',
            'DESCRIPTION',
          ]" />
            </v-col>
        </v-row>
        <RequestFileDialog ref="RequestFile" @returnUploadFile="mappingRequestFile"></RequestFileDialog>
    </v-container>
</template>

<script>
    export default {
        layout: "default",
        middleware: "user",
        components: {
            DataGridView: () => import("@/components/control/DataGridView"),
            DatePicker: () => import("@/components/control/DatePicker"),
            RequestFileDialog: () => import("@/components/part/96/30/9630080_request_file"),
        },

        data: () => ({
            dataList: {
                typeSearchList: [],
                objSearchList: [],
                scheduleSearchList: [],
                typeSetList: [],
                objSetList: [],
                scheduleSetList: [],
                typeGridList: [],
                objGridList: [],
                scheduleGridList: [],
                headerGrid: [],
            },
            modelVal: {
                lstType: null,
                lstObj: null,
                lstSchedule: null,
                lstTypeSet: null,
                lstObjSet: null,
                lstScheduleSet: null,
                dtFromPlan: null,
                dtToPlan: null,
                dtFromResult: null,
                dtToResult: null,
                dtPlanSet: null,
                dtResultSet: null,
                txtDescription: null,
                txtNewRowPK: null,
            },
        }),

        computed: {
            user() {
                return this.$store.getters["auth/user"];
            },
        },

        async created() {
            this.onSetHeader();
            this.LG_LST_9630080("TYPE");
            this.LG_LST_9630080("OBJECT");
            this.LG_LST_9630080("SCHEDULE");
        },

        methods: {
            async LG_LST_9630080(action) {
                const dso = {
                    type: "list",
                    selpro: "LG_LST_9630080",
                    para: [action, this.user.PK],
                };

                switch (action) {
                    case "TYPE":
                        this.dataList.typeSearchList = await this._dsoCall(dso, "select", false);
                        this.dataList.typeSearchList.unshift({ CODEKEY: null, CODEDESC: "All" });
                        this.modelVal.lstType = null;

                        this.dataList.typeSetList = await this._dsoCall(dso, "select", false);
                        this.dataList.typeSetList.unshift({ CODEKEY: null, CODEDESC: "Choose" });
                        this.modelVal.lstTypeSet = null;

                        let typeGridList = await this._dsoCall(dso, "select", false);
                        for (let i = typeGridList.length - 1; i >= 0; i--) {
                            this.dataList.typeGridList.unshift({ CODEKEY: typeGridList[i]["CODEKEY"], CODEDESC: typeGridList[i]["CODEDESC"] });
                        }
                        break;
                    case "OBJECT":
                        this.dataList.objSearchList = await this._dsoCall(dso, "select", false);
                        this.dataList.objSearchList.unshift({ CODEKEY: null, CODEDESC: "All" });
                        this.modelVal.lstObj = null;

                        this.dataList.objSetList = await this._dsoCall(dso, "select", false);
                        this.dataList.objSetList.unshift({ CODEKEY: null, CODEDESC: "Choose" });
                        this.modelVal.lstObjSet = null;

                        let objGridList = await this._dsoCall(dso, "select", false);
                        for (let i = objGridList.length - 1; i >= 0; i--) {
                            this.dataList.objGridList.unshift({ CODEKEY: objGridList[i]["CODEKEY"], CODEDESC: objGridList[i]["CODEDESC"] });
                        }
                        break;
                    case "SCHEDULE":
                        this.dataList.scheduleSearchList = await this._dsoCall(dso, "select", false);
                        this.dataList.scheduleSearchList.unshift({ CODEKEY: null, CODEDESC: "All" });
                        this.modelVal.lstSchedule = null;

                        this.dataList.scheduleSetList = await this._dsoCall(dso, "select", false);
                        this.dataList.scheduleSetList.unshift({ CODEKEY: null, CODEDESC: "Choose" });
                        this.modelVal.lstScheduleSet = null;

                        let scheduleGridList = await this._dsoCall(dso, "select", false);
                        for (let i = scheduleGridList.length - 1; i >= 0; i--) {
                            this.dataList.scheduleGridList.unshift({ CODEKEY: scheduleGridList[i]["CODEKEY"], CODEDESC: scheduleGridList[i]["CODEDESC"] });
                        }
                        break;
                }
            },

            onClick(obj) {
                switch (obj) {
                    case "search":
                        this.$refs.dataGrid.loadData();
                        break;
                    case "delete":
                        this.$refs.dataGrid.deleteRows()
                        break;
                    case "save":
                        this.$refs.dataGrid.saveData()
                        break;
                    case "setRow":
                        this.onAddRow();
                        break;
                    case "setType":
                        var selectRows = this.$refs.dataGrid.getSelectRowsData();
                        for (let i = 0; i < selectRows.length; i++) {
                            selectRows[i].PLAN_TYPE = this.modelVal.lstTypeSet;
                            if (selectRows[i]._rowstatus === "") {
                                selectRows[i]._rowstatus = "u";
                            }
                        }
                        break;
                    case "setObj":
                        var selectRows = this.$refs.dataGrid.getSelectRowsData();
                        for (let i = 0; i < selectRows.length; i++) {
                            selectRows[i].PLAN_OBJ = this.modelVal.lstObjSet;
                            if (selectRows[i]._rowstatus === "") {
                                selectRows[i]._rowstatus = "u";
                            }
                        }
                        break;
                    case "setSchedule":
                        var selectRows = this.$refs.dataGrid.getSelectRowsData();
                        for (let i = 0; i < selectRows.length; i++) {
                            selectRows[i].PLAN_SCHEDULE = this.modelVal.lstScheduleSet;
                            if (selectRows[i]._rowstatus === "") {
                                selectRows[i]._rowstatus = "u";
                            }
                        }
                        break;
                    case "setPlan":
                        var selectRows = this.$refs.dataGrid.getSelectRowsData();
                        for (let i = 0; i < selectRows.length; i++) {
                            selectRows[i].PLAN_DT = this.modelVal.dtPlanSet;
                            if (selectRows[i]._rowstatus === "") {
                                selectRows[i]._rowstatus = "u";
                            }
                        }
                        break;
                    case "setResult":
                        var selectRows = this.$refs.dataGrid.getSelectRowsData();
                        for (let i = 0; i < selectRows.length; i++) {
                            selectRows[i].RESULT_DT = this.modelVal.dtResultSet;
                            if (selectRows[i]._rowstatus === "") {
                                selectRows[i]._rowstatus = "u";
                            }
                        }
                        break;
                    case "setRemark":
                        var selectRows = this.$refs.dataGrid.getSelectRowsData();
                        for (let i = 0; i < selectRows.length; i++) {
                            selectRows[i].DESCRIPTION = this.modelVal.txtDescription;
                            if (selectRows[i]._rowstatus === "") {
                                selectRows[i]._rowstatus = "u";
                            }
                        }
                        break;
                }
            },

            onAddRow() {
                this.$refs.dataGrid.addRowStruct(
                    {
                        PK: new Date().getTime(),
                        PLAN_TYPE: this.modelVal.lstTypeSet,
                        PLAN_OBJ: this.modelVal.lstObjSet,
                        PLAN_SCHEDULE: this.modelVal.lstScheduleSet,
                        PLAN_DT: this.modelVal.dtPlanSet,
                        RESULT_DT: this.modelVal.dtResultSet,
                        DESCRIPTION: this.modelVal.txtDescription,
                    },
                    0
                );
            },

            onCellDbClick(item) {
                switch (item.column.dataField) {
                    case "ATTACH_FILE":
                        if (item.data._rowstatus != 'i') {
                            let params = [
                                item.data._rowstatus,
                                item.data.PK
                            ]
                            this.$refs.RequestFile.dialogIsShow = true;
                            this.$refs.RequestFile.masterPK = item.data.PK;
                            this.$refs.RequestFile.table_name = "TLG_PLAN_OTM";
                            this.$refs.RequestFile.procedure_upload = "LG_UPD_UFTF_9630080_I";
                            this.$refs.RequestFile.folder = "9630080";
                            this.$refs.RequestFile.procedure_search = "LG_SEL_UFTF_9630080";
                            this.$refs.RequestFile.procedure_save = "LG_UPD_UFTF_9630080";
                            this.$refs.RequestFile.radioGroup = "1"
                            this.$refs.RequestFile.isDisTaskResult = this.isDisRequest;
                            this.$refs.RequestFile.isCreateMaster = false
                            this.$refs.RequestFile.procedure_create_master = ""
                            this.$refs.RequestFile.params_create_master = params

                        }
                        else {
                            this.showNotification("warning", "Information", this.$t("please_save_detail_first"));
                        }
                        break;
                }
            },

            mappingRequestFile() {
                this.onClick("search");
            },

            onSetHeader() {
                this.dataList.headerGrid = [
                    {
                        dataField: "PLAN_TYPE",
                        caption: this.$t("plan_type"),
                        allowEditing: true,
                        lookup: { dataSource: this.dataList.typeGridList, valueExpr: 'CODEKEY', displayExpr: 'CODEDESC' },
                    },
                    {
                        dataField: "PLAN_OBJ",
                        caption: this.$t("plan_obj"),
                        allowEditing: true,
                        lookup: { dataSource: this.dataList.objGridList, valueExpr: 'CODEKEY', displayExpr: 'CODEDESC' },
                    },
                    {
                        dataField: "PLAN_SCHEDULE",
                        caption: this.$t("plan_schedule"),
                        allowEditing: true,
                        lookup: { dataSource: this.dataList.scheduleGridList, valueExpr: 'CODEKEY', displayExpr: 'CODEDESC' },
                    },
                    {
                        dataField: "PLAN_DT",
                        caption: this.$t("plan_dt"),
                        allowEditing: true,
                        dataType: "date",
                    },
                    {
                        dataField: "RESULT_DT",
                        caption: this.$t("result_dt"),
                        allowEditing: true,
                        dataType: "date",
                    },
                    {
                        dataField: "ATTACH_FILE",
                        caption: this.$t("attach_file"),
                        allowEditing: false,
                    },
                    {
                        dataField: "DESCRIPTION",
                        caption: this.$t("remark"),
                        allowEditing: true,
                    },
                ];
            },
        },
    };
</script>
