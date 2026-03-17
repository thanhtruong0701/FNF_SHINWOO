<template>
    <v-container fluid class="mt-3 px-0 py-0">
        <v-row dense>
            <v-col md="2" sm="6">
                <DatePicker dense hide-details :label="$t('from_date')" :defaultType="'startOfMonth'"
                    @returnValue="modelVal.dtFrom = $event" :disabled="isProcessing"></DatePicker>
            </v-col>
            <v-col md="2" sm="6">
                <DatePicker dense hide-details :label="$t('to_date')" :defaultType="'today'"
                    @returnValue="modelVal.dtTo = $event" :disabled="isProcessing"></DatePicker>
            </v-col>
            <v-col md="2" sm="12">
                <v-select dense hide-details :label="$t('type')" item-value="CODEKEY" item-text="CODEDESC"
                    :items="dataList.typeList" v-model="modelVal.lstType" :disabled="isProcessing"></v-select>
            </v-col>
            <v-col md="2" sm="12">
                <v-select dense hide-details :label="$t('object')" item-value="CODEKEY" item-text="CODEDESC"
                    :items="dataList.objList" v-model="modelVal.lstObj" :disabled="isProcessing">
                </v-select>
            </v-col>
            <v-col md="2" sm="12">
                <v-select dense hide-details :label="$t('schedule')" item-value="CODEKEY" item-text="CODEDESC"
                    :items="dataList.scheduleList" v-model="modelVal.lstSchedule" :disabled="isProcessing">
                </v-select>
            </v-col>
            <v-col md="2" sm="12" class="text-center">
                <v-tooltip bottom>
                    <template v-slot:activator="{ on }">
                        <v-btn dense icon tile :color="currentTheme" :disabled="isProcessing" @click="onClick('search')"
                            v-on="on">
                            <v-icon>mdi-magnify</v-icon>
                        </v-btn>
                    </template>
                    <span>{{ $t("search") }}</span>
                </v-tooltip>
            </v-col>
        </v-row>
        <v-row dense>
            <v-col md="12" sm="12">
                <DataGridView ref="dataGrid" :auto_load="false" select_mode="No"
                    :max_height="this.windowHeight + 780" :header="this.dataList.headerGrid"
                    @onRowPrepared="onRowPrepared" sel_procedure="LG_SEL_9630085" :filter_paras="[
                        this.modelVal.dtFrom,
                        this.modelVal.dtTo,
                        this.modelVal.lstType,
                        this.modelVal.lstObj,
                        this.modelVal.lstSchedule,
                ]" />
            </v-col>
        </v-row>
    </v-container>
</template>

<script>
    export default {
        layout: "default",
        middleware: "user",
        
        components: {
            DataGridView: () => import("@/components/control/DataGridView"),
            DatePicker: () => import("@/components/control/DatePicker"),
        },

        data: () => ({
            dataList: {
                typeList: [],
                objList: [],
                scheduleList: [],
                headerGrid: [],
                pkList: []
            },
            modelVal: {
                lstType: null,
                lstObj: null,
                lstSchedule: null,
                dtFrom: null,
                dtTo: null,
                txtRemark: null,
            },
        }),

        computed: {
            user() {
                return this.$store.getters["auth/user"];
            },
        },

        async created() {
            this.onLoadHeader();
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
                        this.dataList.typeList = await this._dsoCall(dso, "select", false);
                        this.dataList.typeList.unshift({ CODEKEY: null, CODEDESC: "All" });
                        this.modelVal.lstType = null;
                        break;
                    case "OBJECT":
                        this.dataList.objList = await this._dsoCall(dso, "select", false);
                        this.dataList.objList.unshift({ CODEKEY: null, CODEDESC: "All" });
                        this.modelVal.lstObj = null;
                        break;
                    case "SCHEDULE":
                        this.dataList.scheduleList = await this._dsoCall(dso, "select", false);
                        this.dataList.scheduleList.unshift({ CODEKEY: null, CODEDESC: "All" });
                        this.modelVal.lstSchedule = null;
                        break;
                }
            },

            onClick(obj) {
                switch (obj) {
                    case "search":
                        this.onProcessHeader();
                        this.$refs.dataGrid.loadData();
                        break;
                }
            },

            onRowPrepared(e) {
                if (e.rowType == "data") {
                    if (e.rowIndex % 8 >= 4) {
                        for(var i = 3; i < e.rowElement.cells.length; i++){
                            e.rowElement.cells[i].bgColor = "#E2E1E0";
                        }
                    }
                }
            },

            createObj(fieldName, fieldCaption) {
                let seft = this;
                let obj = {
                    allowEditing: false,
                    width: "80",
                    dataField: fieldName,
                    caption: fieldCaption,
                    customizeText: function (cellInfo, self) {
                        if (cellInfo.value == "Y") {
                            return "✓";
                        }
                        return cellInfo.value;
                    },
                    alignment: "center",
                };
                return obj;
            },

            formatDate(date) {
                var d = new Date(date - 1),
                    month = "" + (d.getMonth() + 1),
                    day = "" + d.getDate(),
                    year = d.getFullYear();

                if (month.length < 2) month = "0" + month;
                if (day.length < 2) day = "0" + day;

                return [year, month, day].join("");
            },

            formatDate2(date) {
                var d = new Date(date - 1),
                    month = "" + (d.getMonth() + 1),
                    day = "" + d.getDate(),
                    year = d.getFullYear();

                if (month.length < 2) month = "0" + month;
                if (day.length < 2) day = "0" + day;

                return [month, day, year].join("/");
            },

            onProcessHeader() {
                this.dataList.headerGrid = [
                    {
                        dataField: "PLAN_TYPE",
                        caption: this.$t("plan_type"),
                        width: "100",
                        allowEditing: false,
                        allowMerge: true,
                    },
                    {
                        dataField: "PLAN_OBJ",
                        caption: this.$t("plan_obj"),
                        width: "100",
                        allowEditing: false,
                        allowMerge: true,
                    },
                    {
                        dataField: "PLAN_SCHEDULE",
                        caption: this.$t("plan_schedule"),
                        width: "100",
                        allowEditing: false,
                        allowMerge: true,
                    },
                    {
                        dataField: "DETAIL",
                        caption: this.$t("detail"),
                        width: "100",
                        allowEditing: false,
                    }
                ];

                var from = this.modelVal.dtFrom.substring(0, 4) + "/" + this.modelVal.dtFrom.substring(4, 6) + "/" + this.modelVal.dtFrom.substring(6, 8);
                var to = this.modelVal.dtTo.substring(0, 4) + "/" + this.modelVal.dtTo.substring(4, 6) + "/" + this.modelVal.dtTo.substring(6, 8);

                var dtFrom = new Date(from);
                var dtTo = new Date(to);
                const oneDay = 24 * 60 * 60 * 1000;
                var diffDays = Math.round(Math.abs((dtTo - dtFrom) / oneDay));

                for (var i = 0; i <= diffDays; i++) {
                    dtFrom.setDate(dtFrom.getDate() + 1);
                    var dstr = this.formatDate(dtFrom);
                    let fieldCaption = this.formatDate2(dtFrom);

                    this.dataList.headerGrid.push(this.createObj(dstr, fieldCaption));
                }
            },

            onLoadHeader() {
                this.dataList.headerGrid = [
                    {
                        dataField: "PLAN_TYPE",
                        caption: this.$t("plan_type"),
                        allowEditing: false,
                        allowMerge: true,
                    },
                    {
                        dataField: "PLAN_OBJ",
                        caption: this.$t("plan_obj"),
                        allowEditing: false,
                        allowMerge: true,
                    },
                    {
                        dataField: "PLAN_SCHEDULE",
                        caption: this.$t("plan_schedule"),
                        allowEditing: false,
                        allowMerge: true,
                    },
                    {
                        dataField: "DETAIL",
                        caption: this.$t("detail"),
                        allowEditing: false,
                    },
                ];
            },
        },
    };
</script>
