<template>

    <v-container fluid v-resize="onResize">
        <v-row align="center" justify="center">
            <v-col cols="4">
                <v-row dense align="center" justify="space-between" no-gutters>
                    <v-col md="5">
                       <BaseDatePicker v-model="selectedFrmDate" month start :label="$t('period_from')" />
                    </v-col> 
                    <v-col md="1" align="center"> ~ </v-col> 
                    <v-col md="5">
                        <BaseDatePicker v-model="selectedToDate" month default :label="$t('period_to')" />
                    </v-col> 
                </v-row>
            </v-col>
            <v-col cols="8">
                <div class="d-flex align-center justify-end">
                    <BaseButton btn_type="icon" icon_type="search" :btn_text="$t('search')" @onclick="search"  />
                </div>
            </v-col>
            <v-col cols="12">
                <DataGridView 
                    select_mode="Single" 
                    ref="dataGrid" 
                    :max_height="limitHeight" 
                    sel_procedure="LG_SEL_7050009_1_NJ" 
                    :filter_paras="[selectedFrmDate, selectedToDate]"
                    :header="headers"
                    @onRowPrepared="onRowPrepared"
                />
            </v-col>
        </v-row>
    </v-container>
</template>

<script>
import moment from "moment";
export default {
    layout: 'default',
    middleware: 'user',

    data() {
        return {
            selectedFrmDate: '',
            selectedToDate: '',
        }
    },

    created() {},

    computed: {
        user() {
        return this.$store.getters["auth/user"];
        },
        limitHeight() {
            return this.windowHeight - 200;
        },
        headers() {
            return [
                {
                  caption: this.$t("no"),
                  columns: [{
                          dataField: 'YYYYMM', 
                          caption: this.$t('info_1'), 
                          allowEditing: false, 
                          allowMerge: true,
                      },
                      {
                          dataField: "DESCRIPTION",
                          caption: this.$t("info_1"),
                          allowEditing: false,
                      }
                  ]
                },
                {
                    dataField: 'AMOUNT_B4DC',
                    caption: this.$t('amt_b4dc'),
                    allowEditing: false,
                    dataType: 'number',
                    formatFloat: 0,
                },
                {
                    dataField: 'AMOUNT_ADC',
                    caption: this.$t('amt_adc'),
                    allowEditing: false,
                    dataType: 'number',
                    formatFloat: 0,
                },
                {
                    dataField: 'DISCOUNT_AMT_TT',
                    caption: this.$t('discount_amt'),
                    allowEditing: false,
                    dataType: 'number',
                    formatFloat: 0,
                },
                {
                    dataField: 'DC_PER',
                    caption: this.$t('dc_per'),
                    allowEditing: false,
                    dataType: 'number',
                    formatFloat: 0,
                },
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
                P_DATE: this.selectedFrmDate,
                P_TO_DATE : this.selectedToDate,
                P_DATE_TODAY: this._formatDate(today,'-'),
                P_DATE_D: this._formatDate(this.selectedFrmDate,'-'),
                P_ToDATE: this._formatDate(this.selectedToDate,'-'),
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