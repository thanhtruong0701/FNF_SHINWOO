<template>

    <v-container fluid v-resize="onResize">
        <v-row align="center" justify="center">
            <v-col cols="2">
                <BaseDatePicker v-model="selectedDate" month default :label="$t('period')" />
            </v-col>
            <v-col cols="9">
                <div class="d-flex align-center justify-end">
                    <BaseButton btn_type="icon" icon_type="search" :btn_text="$t('search')" @onclick="search"  />
                </div>
            </v-col>

            <v-col cols="12">
                <DataGridView 
                    select_mode="Single" 
                    ref="dataGrid" 
                    :max_height="limitHeight" 
                    sel_procedure="JH_SEL_7050008_1_NJ" 
                    :filter_paras="[selectedDate]"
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
            selectedDate: ''
        }
    },

    created() {},

    computed: {
        user() {
        return this.$store.getters["auth/user"];
        },
        limitHeight() {
            return this.windowHeight - 180;
        },
        headers() {
            return [
                {
                    dataField: 'SPEC03_NM',
                    caption: this.$t('item_kind'),
                    allowEditing: false,
                },
                {
                  caption: this.$t("month"),
                  columns: [{
                          dataField: 'THIS_QTY', 
                          caption: this.$t('qty'), 
                          allowEditing: false, 
                          dataType: 'number',
                          formatFloat: 0 ,
                          summaryType: 'sum',
                       },
                      {
                          dataField: 'THIS_AMT', 
                          caption: this.$t('amount'), 
                          allowEditing: false, 
                          dataType: 'number',
                          formatFloat: 0 ,
                          summaryType: 'sum',
                      }
                  ]
                },
                {
                  caption: this.$t('cumulative'), 
                  allowEditing: false, 
                  columns: [{
                    dataField: 'ACC_QTY', 
                    caption: this.$t('qty'), 
                    allowEditing: false, 
                    dataType: 'number',
                    formatFloat: 0 ,
                    summaryType: 'sum',
                  },
                  {
                      dataField: "ACC_AMT",
                      caption: this.$t('amount'),
                      allowEditing: false, 
                      alignment: "right", 
                      dataType: 'number',
                      formatFloat: 0 ,
                      summaryType: 'sum',                      
                  },
                  {
                      dataField: "RATE_QTY",
                      caption: this.$t('ratio_qty'),
                      allowEditing: false, 
                      alignment: "right", 
                      dataType: 'number',
                      formatFloat: 2 ,
                      summaryType: 'sum'                   
                  },
                  {
                      dataField: "RATE_AMT",
                      caption: this.$t('ratio_amt'),
                      allowEditing: false, 
                      alignment: "right", 
                      dataType: 'number',
                      formatFloat: 2 ,
                      summaryType: 'sum'                   
                  }  
              ]},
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