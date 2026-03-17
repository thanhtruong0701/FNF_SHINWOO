<template>
  <GwGridLayout dense colsPerRow="4" justify="space-between" @callBackHeight="gridHeight = _calculateHeight($event,90)">
    <div slot="1" class="d-flex align-center">
      <BaseDatePicker :label="$t('from_date')" default v-model="fromDate" readonly></BaseDatePicker>
      <div class="mx-2"></div>
      <BaseDatePicker :label="$t('to_date')" default v-model="toDate" readonly></BaseDatePicker>
    </div>
    <BaseInput slot="2" :label="$t('event_id')" v-model="eventID" />
    <span slot="3" class="font-weight-bold error--text">{{totalRows}} {{ $t('rows') }}</span>
    <div slot="4" class="d-flex justify-end">
      <BaseButton btn_type="icon" icon_type="search" :btn_text="$t('search')" @onclick="search" />
    </div>
    <DataGridView 
      slot="5"
      colspan="12"
      select_mode="Single" 
      ref="dataGrid" 
      :max_height="gridHeight" 
      :header="headers"
      sel_procedure="POP_SEL_MEDF010" 
      :filter_paras="[
        fromDate, toDate, eventID
      ]"
      @rowCount="totalRows = $event"
    />
  </GwGridLayout>
</template>

<script>
export default {
  layout: "default",
  middleware: "user",

  data: () => ({
    fromDate: "",
    toDate: "",
    eventID: "",
    gridHeight: 0,
    totalRows: 0
  }),

  computed: {
    headers() {
      return [
        {
          dataField: "EVENTID",
          caption: this.$t('eventid'),
          allowEditing: false,
        },
        {
          dataField: "SOURCENAME",
          caption: this.$t('sourcename'),
          allowEditing: false,
        },
        {
          dataField: "SOURCEPATH",
          caption: this.$t('sourcepath'),
          allowEditing: false,
        },
        {
          dataField: "SOURCEID",
          caption: this.$t('sourceid'),
          allowEditing: false,
        },
        {
          dataField: "SERVERNAME",
          caption: this.$t('servername'),
          allowEditing: false,
        },
        {
          dataField: "TICKSTIMESTAMP",
          caption: this.$t('tickstimestamp'),
          allowEditing: false,
        },
        {
          dataField: "EVENTTIMESTAMP",
          caption: this.$t('eventtimestamp'),
          allowEditing: false,
        },
        {
          dataField: "EVENTCATEGORY",
          caption: this.$t('eventcategory'),
          allowEditing: false,
        },
        {
          dataField: "SEVERITY",
          caption: this.$t('severity'),
          allowEditing: false,
        },
        {
          dataField: "PRIORITY",
          caption: this.$t('priority'),
          allowEditing: false,
        },
        {
          dataField: "MESSAGE",
          caption: this.$t('message'),
          allowEditing: false,
        },
        {
          dataField: "CONDITIONNAME",
          caption: this.$t('conditionname'),
          allowEditing: false,
        },
        {
          dataField: "SUBCONDITIONNAME",
          caption: this.$t('subconditionname'),
          allowEditing: false,
        },
        {
          dataField: "ALARMCLASS",
          caption: this.$t('alarmclass'),
          allowEditing: false,
        },
        {
          dataField: "ACTIVE",
          caption: this.$t('active'),
          allowEditing: false,
        },
        {
          dataField: "ACKED",
          caption: this.$t('acked'),
          allowEditing: false,
        },
        {
          dataField: "EFFDISABLED",
          caption: this.$t('effdisabled'),
          allowEditing: false,
        },
        {
          dataField: "DISABLED",
          caption: this.$t('disabled'),
          allowEditing: false,
        },
        {
          dataField: "EFFSUPPRESSED",
          caption: this.$t('effsuppressed'),
          allowEditing: false,
        },
        {
          dataField: "SUPPRESSED",
          caption: this.$t('suppressed'),
          allowEditing: false,
        },
        {
          dataField: "PERSONID",
          caption: this.$t('personid'),
          allowEditing: false,
        },
        {
          dataField: "CHANGEMASK",
          caption: this.$t('changemask'),
          allowEditing: false,
        },
        {
          dataField: "INPUTVALUE",
          caption: this.$t('inputvalue'),
          allowEditing: false,
        },
        {
          dataField: "LIMITVALUE",
          caption: this.$t('limitvalue'),
          allowEditing: false,
        },
        {
          dataField: "QUALITY",
          caption: this.$t('quality'),
          allowEditing: false,
        },
        {
          dataField: "EVENTASSOCIATIONID",
          caption: this.$t('eventassociationid'),
          allowEditing: false,
        },
        {
          dataField: "USERCOMMENT",
          caption: this.$t('usercomment'),
          allowEditing: false,
        },
        {
          dataField: "COMPUTERID",
          caption: this.$t('computerid'),
          allowEditing: false,
        },
        {
          dataField: "TAG1VALUE",
          caption: this.$t('tag1value'),
          allowEditing: false,
        },
        {
          dataField: "TAG2VALUE",
          caption: this.$t('tag2value'),
          allowEditing: false,
        },
        {
          dataField: "TAG3VALUE",
          caption: this.$t('tag3value'),
          allowEditing: false,
        },
        {
          dataField: "TAG4VALUE",
          caption: this.$t('tag4value'),
          allowEditing: false,
        },
        {
          dataField: "SHELVED",
          caption: this.$t('shelved'),
          allowEditing: false,
        },
        {
          dataField: "AUTOUNSHELVETIME",
          caption: this.$t('autounshelvetime'),
          allowEditing: false,
        },
        {
          dataField: "GROUPPATH",
          caption: this.$t('grouppath'),
          allowEditing: false,
        },
        {
          dataField: "EVENTTYPE",
          caption: this.$t('eventtype'),
          allowEditing: false,
        },
        {
          dataField: "CRT_BY",
          caption: this.$t('crt_by'),
          allowEditing: false,
        },
        {
          dataField: "CRT_DT",
          caption: this.$t('crt_dt'),
          allowEditing: false,
        },
        {
          dataField: "YYYYMMDD",
          caption: this.$t('yyyymmdd'),
          dataType: "date",
          allowEditing: false,
        },
      ];
    },
    dataGridRefs() {
      return this.$refs.dataGrid;
    },
  },

  methods: {
    search() {
      this.dataGridRefs.loadData();
    },
  },
};
</script>

<style></style>
