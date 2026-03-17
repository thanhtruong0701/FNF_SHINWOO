<template>

    <v-container fluid v-resize="onResize">
        <v-row align="center" justify="center">
            <v-col cols="3">
                <BaseDatePicker v-model="selectedDate" default :label="$t('date')" />
            </v-col>
            <v-col cols="9">
                <div class="d-flex align-center justify-end">
                    <BaseButton btn_type="icon" icon_type="search" :btn_text="$t('search')" @onclick="search"  />
                    <BaseButton btn_type="icon" icon_type="excel" :btn_text="$t('print')" @onclick="printReport"  />
                </div>
            </v-col>

            <v-col cols="12">
                <DataGridView 
                    select_mode="Single" 
                    ref="dataGrid" 
                    :max_height="limitHeight" 
                    sel_procedure="LG_SEL_DSBS20280_1_NJ" 
                    :filter_paras="[selectedDate]"
                    :header="headers"
                    @onRowPrepared="onRowPrepared"
                />
            </v-col>
        </v-row>
    </v-container>
</template>

<script>
export default {
    layout: 'default',
    middleware: 'user',

    data() {
        return {
            selectedDate: ''
        }
    },

    created() {},

    computed: {
        user() {
        return this.$store.getters["auth/user"];
        },
        limitHeight() {
            return Math.floor(this.formContainerHeight/2)
        },
        headers() {
            return [
                {
                    dataField: 'INFO_1', 
                    caption: this.$t('info_1'), 
                    allowEditing: false, 
                    allowMerge: true
                },
                {
                    dataField: 'INFO_2',
                    caption: this.$t('info_2'),
                    allowEditing: false
                },
                {
                    dataField: 'BEF_DC_AMT_10',
                    caption: this.$t('bef_dc_amt_10'),
                    allowEditing: false,
                    alignment: 'right'
                },
                {
                    dataField: 'BEF_DC_AMT_20',
                    caption: this.$t('bef_dc_amt_20'),
                    allowEditing: false,
                    alignment: 'right'
                },
                {
                    dataField: 'BEF_DC_AMT_30',
                    caption: this.$t('bef_dc_amt_30'),
                    allowEditing: false,
                    alignment: 'right'
                },
                {
                    dataField: 'BEF_DC_AMT_40',
                    caption: this.$t('bef_dc_amt_40'),
                    allowEditing: false,
                    alignment: 'right' 
                },
                {
                    dataField: 'BEF_DC_AMT_TTL',
                    caption: this.$t('bef_dc_amt_ttl'),
                    allowEditing: false,
                    alignment: 'right'
                }
            ]
        }
    },

    methods: {
            onRowPrepared(e) {
            if (e.rowType === "data") {
                e.rowElement.style.fontWeight = "bold";
            }
         },
      async search() {
             this.$refs.dataGrid.loadData();
         },

       async printReport() {
  
            let today = new Date();
            var param =  
            [{ 
                P_DATE: this.selectedDate,
                P_DATE_TODAY: this._formatDate(today,'-'),
                P_DATE_D: this._formatDate(this.selectedDate,'-'),
            }];
            // File name use for save as file
            var file_nm = "rpt_7050001"+"_"+this.user.USER_ID+".xlsx"; 
            
            //file js use for make excel: gsf20\app\Controllers\Http\report\70\50\rpt7050001.js
            var url_path = "/report/rpt7050001/rpt7050001_01";  
            try 
            {  
                const result = await this.$axios.$get(url_path, { responseType : "blob", params: {para: param}});  
                this._ExcelSaveAs(result, file_nm);  
            }  
            catch (e) 
            { 
                this.showNotification("danger", e.message, "", 4000);
            }
        }
    }

}
</script>